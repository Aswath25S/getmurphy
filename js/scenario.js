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

// Keep the address bar in step with the sliders, so the page's own URL reopens the current settings.
export function scenarioSync(namespace, values, defaults) {
  return () => history.replaceState(null, '', scenarioURL(location.href, namespace, values(), defaults));
}
