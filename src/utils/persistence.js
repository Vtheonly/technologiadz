/**
 * Persistence layer — "Context Memory UI" pattern.
 *
 * Stores lightweight user-session state in localStorage so the app
 * remembers what the user was doing across page reloads:
 *   - last active section
 *   - last scroll position
 *   - preferred language
 *   - preferred density mode
 *   - last-edited form values (contact form, academic dashboard)
 *
 * All access is defensive: if localStorage is unavailable (SSR,
 * privacy mode, quota exceeded) the helpers silently degrade to
 * in-memory no-ops.
 */

const STORAGE_KEY = 'technologiadz:context';

const memory = new Map();

function hasLocalStorage() {
  try {
    const k = '__tdz_test__';
    window.localStorage.setItem(k, '1');
    window.localStorage.removeItem(k);
    return true;
  } catch {
    return false;
  }
}

function readAll() {
  if (!hasLocalStorage()) return memory;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeAll(data) {
  const merged = { ...readAll(), ...data };
  if (!hasLocalStorage()) {
    Object.entries(merged).forEach(([k, v]) => memory.set(k, v));
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // Quota exceeded — fall back to memory.
    Object.entries(merged).forEach(([k, v]) => memory.set(k, v));
  }
}

export const contextMemory = {
  get(key, fallback = null) {
    const all = readAll();
    return key in all ? all[key] : fallback;
  },
  set(key, value) {
    writeAll({ [key]: value });
  },
  clear() {
    if (hasLocalStorage()) {
      try { window.localStorage.removeItem(STORAGE_KEY); } catch { /* noop */ }
    }
    memory.clear();
  },
};
