(function () {
  "use strict";
  function keyHidden(routeId) {
    return `hidden:${routeId}`;
  }
  function keyOrder(routeId) {
    return `order:${routeId}`;
  }
  function readSet(key) {
    try {
      return new Set(JSON.parse(localStorage.getItem(key) || "[]"));
    } catch {
      localStorage.removeItem(key);
      return new Set();
    }
  }
  function writeSet(key, set) {
    try {
      localStorage.setItem(key, JSON.stringify([...set]));
    } catch {}
  }
  function readArr(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "[]");
    } catch {
      localStorage.removeItem(key);
      return [];
    }
  }
  function writeArr(key, arr) {
    try {
      localStorage.setItem(key, JSON.stringify(arr || []));
    } catch {}
  }
  const Prefs = {
    keyHidden,
    getHidden(routeId) {
      return readSet(keyHidden(routeId));
    },
    addHidden(routeId, id) {
      const s = readSet(keyHidden(routeId));
      s.add(id);
      writeSet(keyHidden(routeId), s);
    },
    removeHidden(routeId, id) {
      const s = readSet(keyHidden(routeId));
      s.delete(id);
      writeSet(keyHidden(routeId), s);
    },
    keyOrder,
    getOrder(routeId) {
      return readArr(keyOrder(routeId));
    },
    setOrder(routeId, ids) {
      writeArr(keyOrder(routeId), Array.isArray(ids) ? ids : []);
    },
  };
  window.Prefs = Prefs;
})();
