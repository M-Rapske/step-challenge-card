// Example people for the preview. All values are simulated.
const MIN = 60e3, HOUR = 3600e3, DAY = 24 * HOUR;
const params = new URLSearchParams(location.search), lang = params.get("lang") || "de", say = (a, b) => (lang === "de" ? a : b);
const hash = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const midnight = (t, n = 0) => { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d.getTime(); };

/** Invented steps of a day. week: strength per weekday, from Sunday on. */
const plan = (p, day) => { const n = Math.round(day / DAY), mood = hash(n * 3.7 + p.seed) * 0.75 + 0.62, rest = hash(n * 1.3 + p.seed * 7) > 0.93 ? 0.4 : 1; return Math.round(p.base * p.week[new Date(day).getDay()] * mood * rest * (1 + 0.12 * Math.sin(n / 40 + p.seed))); };
/** Share of the day's steps that is done at a certain time. */
const share = (p, h) => { const s = (at, w) => 1 / (1 + Math.exp(-(h - at) / w)), f = (x) => p.peaks.reduce((a, [at, w, part]) => a + part * s(at, w), 0); h = Math.min(h, 23.9); const v = f(h), keep = h; h = 0; const zero = f(0); h = 23.9; const end = f(23.9); h = keep; return Math.max(0, (v - zero) / (end - zero)); };

export function createDemo(card, dark) {
  const now = Date.now(), states = {}, registry = [], entities = {}, devices = {}, raw = {}, daily = {}, store = {}, iso = (t) => new Date(t).toISOString();
  const add = (id, state, attributes, reg) => { if (state != null) states[id] = { entity_id: id, state: String(state), attributes, last_changed: iso(now - 4 * MIN), last_updated: iso(now - 4 * MIN) }; if (reg) { registry.push({ entity_id: id, platform: "mobile_app", disabled_by: null, ...reg }); if (!reg.disabled_by) entities[id] = { entity_id: id, platform: "mobile_app", device_id: reg.device_id }; } };
  const device = (id, name, model, person) => { devices[id] = { id, name, model }; add(`device_tracker.${id}`, "home", {}, { unique_id: `x${id}`, device_id: id }); if (person) states[`person.${person}`].attributes.device_trackers.push(`device_tracker.${id}`); };
  const people = [
    { k: "anna", name: "Anna", seed: 3, base: 10300, week: [1.1, 1, 0.95, 1, 1.05, 0.95, 1.2], peaks: [[7.4, 0.35, 0.3], [12.6, 0.4, 0.2], [18.3, 0.6, 0.5]], phones: [["iPhone 16", "pedometer_steps"]] },
    { k: "ben", name: "Ben", seed: 11, base: 9900, week: [0.7, 1.15, 1.1, 1.1, 1.15, 1.1, 0.8], peaks: [[8.2, 0.5, 0.35], [13, 1.2, 0.35], [17.2, 0.5, 0.3]], phones: [["Pixel 9", "health_connect_steps"], ["Pixel Watch", "daily_steps"]] },
    { k: "clara", name: "Clara", seed: 23, base: 8300, week: [1.4, 0.8, 0.85, 0.9, 0.85, 1, 1.45], peaks: [[9.5, 0.8, 0.3], [15, 1.5, 0.5], [20, 0.5, 0.2]], phones: [["iPhone 15", "pedometer_steps"]] },
    { k: "jonas", name: "Jonas", seed: 31, base: 7000, week: [0.8, 0.9, 1.3, 0.9, 1.3, 0.9, 1.1], peaks: [[7.8, 0.3, 0.4], [16.5, 1, 0.6]], phones: [["Galaxy S24", "steps_sensor"]] },
  ];
  for (const p of people) {
    states[`person.${p.k}`] = { entity_id: `person.${p.k}`, state: "home", attributes: { friendly_name: p.name, device_trackers: [] }, last_updated: iso(now) };
    p.phones.forEach(([model, kind], i) => {
      const dev = `${p.k}_${i}`, id = `sensor.${dev}_steps`, boot = kind === "steps_sensor", less = i ? 0.82 : 1; device(dev, model, model, p.k);
      let count = 214000; const rows = (daily[id] = []), list = (raw[id] = []);
      for (let n = -400; n <= 0; n++) { const day = midnight(now, n), done = n ? 1 : share(p, (now - day) / HOUR), v = Math.round(plan(p, day) * less * done); count += v; rows.push({ start: day, end: midnight(now, n + 1), state: boot ? count : v, change: v }); }
      for (let n = -2, sum = count - rows.slice(-3).reduce((a, r) => a + r.change, 0); n <= 0; n++) { const day = midnight(now, n), all = Math.round(plan(p, day) * less); for (let h = 0.25; h < 24 && day + h * HOUR <= now; h += 0.25) { const v = Math.round(all * share(p, h)); list.push({ s: String(boot ? sum + v : v), lu: (day + h * HOUR) / 1000 }); } sum += Math.round(all * share(p, 23.9)); }
      add(id, list.at(-1).s, { unit_of_measurement: "steps", friendly_name: `${model} Steps` }, { unique_id: `${dev}_${kind}`, device_id: dev });
    });
  }
  device("tablet", say("iPad Küche", "Kitchen iPad"), "iPad"); device("old", say("Altes Handy", "Old phone"), "Pixel 6"); add("sensor.old_steps", null, {}, { unique_id: "old_steps_sensor", device_id: "old", disabled_by: "integration" });
  const make = () => ({
    states: { ...states }, entities, devices, language: lang, locale: { language: lang }, config: { time_zone: Intl.DateTimeFormat().resolvedOptions().timeZone, unit_system: { length: params.get("units") === "us" ? "mi" : "km" } }, themes: { darkMode: dark() },
    callWS: async (q) => {
      await new Promise((r) => setTimeout(r, 60));
      if (q.type === "config/entity_registry/list") return registry;
      if (q.type === "frontend/get_user_data") return { value: store[q.key] ?? null };
      if (q.type === "frontend/set_user_data") { store[q.key] = q.value; return null; }
      const from = Date.parse(q.start_time);
      if (q.type === "history/history_during_period") return Object.fromEntries(q.entity_ids.map((id) => [id, raw[id].filter((x, i, l) => x.lu * 1000 >= from || l[i + 1]?.lu * 1000 >= from)]));
      return Object.fromEntries(q.statistic_ids.map((id) => [id, daily[id].filter((r) => r.start >= from)]));
    },
  });
  card.hass = make(); return () => { card.hass = make(); };
}
