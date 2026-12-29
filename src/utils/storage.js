export function readJson(key, fallbackValue) {
  const raw = localStorage.getItem(key);
  if (!raw) return fallbackValue;

  try {
    return JSON.parse(raw);
  } catch {
    return fallbackValue;
  }
}

export function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function readCsvList(key) {
  const raw = localStorage.getItem(key);
  if (!raw) return [];
  return [...new Set(raw.split(",").map((item) => item.trim()).filter(Boolean))];
}

export function writeCsvList(key, list) {
  localStorage.setItem(key, [...new Set(list)].join(","));
}
