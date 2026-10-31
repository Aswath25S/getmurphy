"""Independent Decimal audit. Does not import the JavaScript financial/screen code."""
import json, sys
from decimal import Decimal, getcontext
getcontext().prec = 45
raw = json.load(sys.stdin)
D = lambda x: Decimal(str(x))
fx = {k: D(v) for k,v in raw['fx'].items()}
base, cure, margin = raw['base'], D(raw['cure']), D(raw['margin'])
ramp = [D('0.2'), D('0.6'), D(1)]
records = raw['records']; by_code = {r['code']: r for r in records}

def price(r): return min(D('1.5'), (D(r['gdpPerCapitaUSD']) / D(by_code['PL']['gdpPerCapitaUSD'])).sqrt())
def book(r):
    s=r['stage2']; amount=D(s['bookLocalBn']); currency=s['bookCurrency']
    return amount*fx['EUR'] if currency=='EUR' else amount/fx['DKK']*fx['EUR'] if currency=='DKK' else amount/fx[currency]
def pool(r, signal=None, params=base):
    return book(r)*1000 * D(r['stage2']['signal'] if signal is None else signal) * D(params['K']) * cure * D(params['fee'])/100 * price(r)
def economics(code, params):
    r=by_code[code]; p=pool(r,params=params); cost=[D(v) for v in raw['costs'][code]]
    revenue=[p*D(params['share'])/100*x for x in ramp]; gross=[v*margin for v in revenue]
    contribution=[v-c for v,c in zip(gross,cost)]
    return dict(bookUSDbn=book(r),price=price(r),pool=p,rev=revenue,gross=gross,cost=cost,con=contribution,cum=sum(contribution),be=cost[2]/(p*margin)*100,be3=sum(cost)/(p*margin*sum(ramp))*100)
def ability(r): return sum(D(v[0]) for v in r['ability'].values())
def debt(r): return None if r['hhDebtPctGDP'] is None else D(r['hhDebtPctGDP'])/100*D(r['gdpUSDm'])/1000

def scale(values):
    if not values:return []
    logs=[v.ln() for v in values]; lo=min(logs); span=max(logs)-lo
    return [(v-lo)/span if span else D(1) for v in logs]
def screen(weight=D('.5'), min_debt=D(40), min_npl=D(1), overrides=None):
    survivors=[]; knocked=[]
    for r in records:
        ko='K1' if debt(r) is None or debt(r)<min_debt else 'K2' if r['bankNPL'] is None or D(r['bankNPL'])<min_npl else 'K3' if all(r['ability'][k][0]==0 for k in ['language','client','neighbour']) else None
        if ko: knocked.append(dict(code=r['code'],ko=ko))
        else: survivors.append(r)
    attr=scale([debt(r)*D(r['bankNPL'])/100*price(r) for r in survivors])
    stage1=[dict(code=r['code'],debt=debt(r),price=price(r),ability=ability(r),attractiveness=a,score=weight*a+(1-weight)*ability(r)/8) for r,a in zip(survivors,attr)]
    stage1.sort(key=lambda r:-r['score'])
    for i,r in enumerate(stage1):r['rank']=i+1
    candidates=[r for r in stage1[:9] if 'stage2' in by_code[r['code']]]
    pools=[pool(by_code[r['code']], (overrides or {}).get(r['code'])) for r in candidates]
    attr=scale(pools)
    stage2=[dict(code=r['code'],pool=p,score=weight*a+(1-weight)*r['ability']/8,stage1Rank=r['rank']) for r,p,a in zip(candidates,pools,attr)]
    stage2.sort(key=lambda r:-r['score'])
    for i,r in enumerate(stage2):r['rank']=i+1
    return dict(stage1=stage1,knockedOut=knocked,stage2=stage2,shortlist=[r['code'] for r in stage2[:4]])

def threshold(code):
    lo,hi=D('1e-12'),D(1)
    if code not in screen(overrides={code:hi})['shortlist']:return None
    for _ in range(65):
        mid=(lo+hi)/2
        if code in screen(overrides={code:mid})['shortlist']:hi=mid
        else:lo=mid
    return hi
financials={code:economics(code,base) for code in raw['order']}
scores=[]
weights=[D(row[2]) for row in raw['dimensions']]
for j,code in enumerate(raw['order']):scores.append(dict(code=code,score=sum(w*D(row[3][j]) for w,row in zip(weights,raw['dimensions']))/sum(weights)))
scores.sort(key=lambda r:-r['score'])
fit={code:sum(D(row[1][j]) for row in raw['fit'])/len(raw['fit']) for j,code in enumerate(raw['order'])}
# Recompute every financial slider combination in a separate implementation.
# Emit compact pool/contribution/break-even records, checked by the caller.
grid=[]
for fee in range(2,13):
    for flow in range(4,13):
        for share in range(2,21):
            p=dict(fee=fee/2,K=flow/4,share=share/2)
            grid.append(dict(params=p,values={c:{k:v for k,v in economics(c,p).items() if k in ['pool','cum','be','be3']} for c in raw['order']}))
result=dict(financials=financials,screen=screen(),scores=scores,fit=fit,thresholds={c:threshold(c) for c in ['AT','IE','FI','DK','IN','GR']},financialGrid=grid)
def encode(x):
    if isinstance(x,Decimal):return str(x)
    raise TypeError(type(x).__name__)
json.dump(result,sys.stdout,default=encode)
