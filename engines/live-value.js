// Share one live subscription, including the first snapshot, across polling UIs.
// Failed subscriptions are evicted so returning online can establish a fresh one.
export function liveValueCache(subscribe) {
  const entries = new Map();
  return {
    async read(key) {
      let entry = entries.get(key);
      if (!entry) {
        entry = { value: null, ready: null, off: () => {} };
        entries.set(key, entry);
        entry.ready = new Promise((resolve, reject) => {
          entry.off = subscribe(key, value => { entry.value = value; resolve(); }, error => {
            entries.delete(key); reject(error);
          });
        });
      }
      await entry.ready;
      return entry.value;
    },
    clear() { for (const entry of entries.values()) entry.off(); entries.clear(); }
  };
}
