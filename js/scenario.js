// URL scenarios use a page-specific namespace and validated slider steps.
export function parseScenario(search, namespace, defaults, rules) {
  const query = new URLSearchParams(search);
  return Object.fromEntries(Object.entries(defaults).map(([key, fallback]) => {
    const raw = query.get(`${namespace}.${key}`), rule = rules[key];
    const value = raw == null || raw.trim() === '' ? NaN : Number(raw);
    if (!Number.isFinite(value) || value < rule.min || value > rule.max) return [key, fallback];
    const snapped = rule.min + Math.round((value - rule.min) / rule.step) * rule.step;
    return [key, +snapped.toFixed(8)];
  }));
}

export function readScenario(namespace, defaults, inputs) {
  const rules = Object.fromEntries(Object.entries(inputs).map(([key, input]) => [key, {
    min: +input.min, max: +input.max, step: +input.step || 1,
  }]));
  return parseScenario(location.search, namespace, defaults, rules);
}

export function scenarioURL(current, namespace, values, defaults) {
  const url = new URL(current);
  Object.entries(values).forEach(([key, value]) => {
    const name = `${namespace}.${key}`;
    if (value === defaults[key]) url.searchParams.delete(name);
    else url.searchParams.set(name, value);
  });
  return url;
}

export function scenarioControls(host, namespace, values, defaults) {
  host.innerHTML = '<button type="button" class="btn" data-action="share">Copy scenario link</button>'
    + '<span class="note" role="status" data-share-status></span>';
  const update = () => {
    const url = scenarioURL(location.href, namespace, values(), defaults);
    history.replaceState(null, '', url);
    host.querySelector('[data-share-status]').textContent = '';
  };
  host.querySelector('button').addEventListener('click', async () => {
    const url = scenarioURL(location.href, namespace, values(), defaults).href;
    try {
      await navigator.clipboard.writeText(url);
      host.querySelector('[data-share-status]').textContent = 'Scenario link copied.';
    } catch {
      host.querySelector('[data-share-status]').innerHTML = '';
      const label = document.createElement('label');
      label.textContent = 'Copy this scenario link: ';
      const input = document.createElement('input');
      input.type = 'text'; input.readOnly = true; input.value = url;
      label.append(input); host.querySelector('[data-share-status]').append(label);
      input.focus(); input.select();
    }
  });
  return update;
}
