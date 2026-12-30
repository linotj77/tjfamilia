window.midiaLocal = (() => {
  if (!window.indexedDB) return null;
  const urls = /* @__PURE__ */ new Map(), abrir = new Promise((ok, no) => {
    const r = indexedDB.open("adoracao-midia", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("m");
    r.onsuccess = () => ok(r.result);
    r.onerror = () => no(r.error);
  });
  const faz = async (modo, fn) => {
    const db = await abrir;
    return new Promise((ok, no) => {
      const t = db.transaction("m", modo), q = fn(t.objectStore("m"));
      t.oncomplete = () => ok(q.result);
      t.onerror = t.onabort = () => no(t.error);
    });
  };
  const guardar = async (id, b) => {
    await faz("readwrite", (s) => s.put(b, id));
    if (!urls.has(id)) urls.set(id, URL.createObjectURL(b));
  };
  const pronto = (async () => {
    const ks = await faz("readonly", (s) => s.getAllKeys());
    for (const k of ks) urls.set(k, URL.createObjectURL(await faz("readonly", (s) => s.get(k))));
  })().catch(() => {
  });
  return {
    pronto,
    guardar,
    url: (id) => urls.get(id) || "",
    ler: (id) => faz("readonly", (s) => s.get(id)),
    async upload(b) {
      var _a, _b;
      if (!/^(image|video)\//.test(b.type)) throw new Error("Envie uma imagem ou um vídeo.");
      const id = "m" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      try {
        await guardar(id, b);
      } catch (e) {
        throw new Error("Não há espaço neste aparelho para este arquivo.");
      }
      (_b = (_a = navigator.storage) == null ? void 0 : _a.persist) == null ? void 0 : _b.call(_a);
      return { id };
    }
  };
})();
if ("serviceWorker" in navigator && !window.RECEPTOR) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {
}));
