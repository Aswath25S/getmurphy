import {chromium} from '@playwright/test';
const [out, ...pages] = process.argv.slice(2);
const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1280,height:900}});
for (const u of pages){ await p.goto('http://127.0.0.1:8123/'+u); await p.waitForTimeout(300); await p.screenshot({path: `${out}/${u.replace(/\W/g,'_')}.png`, fullPage:true}); }
await b.close();
