var _a, _b, _c;
{
  let toast2 = function(m, rot, fn) {
    const t = $("#toast");
    t.innerHTML = "<span></span>";
    t.firstChild.textContent = m;
    if (rot) {
      const b = document.createElement("button");
      b.textContent = rot;
      b.onclick = () => {
        t.hidden = true;
        fn();
      };
      t.append(b);
    }
    t.hidden = false;
    clearTimeout(tToast);
    tToast = setTimeout(() => t.hidden = true, rot ? 9e3 : 4e3);
  }, salvar2 = function(id, ja) {
    sujos.add(id);
    marca("Salvando…");
    clearTimeout(tempo[id]);
    tempo[id] = setTimeout(() => gravar2(id), ja ? 0 : 700);
  }, gravar2 = function(id) {
    fila[id] = (fila[id] || Promise.resolve()).then(async () => {
      await conectado;
      const p = projetos.get(id);
      if (!p || !sujos.has(id)) return;
      sujos.delete(id);
      p.em = Date.now();
      p.por = EU;
      try {
        if (local) {
          if (!ls.set("projetos", [...projetos.values()])) throw "cheio";
        } else await db.doc("projetos/" + id).set(clone(p));
        if (!sujos.has(id)) marca("Salvo");
      } catch (e) {
        sujos.add(id);
        marca("Não salvo");
        falhou(e);
      }
    });
  }, ouvirResp2 = function(id) {
    if (respDe === id) return;
    pararResp == null ? void 0 : pararResp();
    pararResp = null;
    respDe = id;
    resp = [];
    conectado.then(() => {
      if (respDe !== id) return;
      if (local) {
        resp = ls.get("resp:" + id, []);
        pintarResp2();
        return;
      }
      pararResp = db.collection(`projetos/${id}/respostas`).onSnapshot((s) => {
        resp = s.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => a.em - b.em);
        pintarResp2();
      }, () => {
      });
    });
  }, refs2 = function(txt) {
    let livro = 0;
    const n = (x, k) => String(x).padStart(k, "0");
    return (txt || "").split(";").map((s) => s.trim()).filter(Boolean).map((r) => {
      const m = r.match(/^((?:[1-3]\s*)?[^\d]*?)\s*(\d+)(?:\s*:\s*(\d+))?(?:(\s*[-–]\s*)(\d+)(?!\s*:))?/);
      if (!m) return { r };
      if (m[1].trim()) {
        let a = semAc(m[1]).replace(/^(\d)\s*/, "$1 ");
        if (a === "salmo") a = "salmos";
        if (a === "revelacao") a = "apocalipse";
        livro = LIVROS.indexOf(a) + 1;
      }
      if (!livro) return { r };
      const c = n(livro, 2) + n(m[2], 3);
      let u = c + n(m[3] || 1, 3);
      if (m[3] && m[5]) u += "-" + c + n(m[5], 3);
      return { r, u: "https://www.jw.org/finder?wtlocale=T&bible=" + u };
    });
  }, criar2 = function(m) {
    const p = { id: uid(), tit: m.tit, tema: m.tema || "", data: "", cor: m.cor || CORES[Math.random() * 6 | 0], s: m.s.map(etapa) };
    projetos.set(p.id, p);
    salvar2(p.id, true);
    return p.id;
  }, casa2 = function() {
    const l = [...projetos.values()].sort((a, b) => (b.em || 9e15) - (a.em || 9e15));
    $("#lista").innerHTML = l.length ? `<div class="gr">${l.map((p) => cartao(p, `<a class="btn" style="background:#1d1838;color:#fff" href="#exibir-${esc(p.id)}">Exibir</a><a class="btn" style="background:#fff;color:#1d1838" href="#montar-${esc(p.id)}">Editar</a>`)).join("")}</div>` : `<div class="vaz"><h3>${carregou ? "Nenhum projeto ainda" : "Carregando projetos…"}</h3><p>Use uma ideia pronta como ponto de partida ou monte o seu do zero. Ele aparece aqui para exibir ou editar quando quiser.</p><a class="btn pri" href="#ideias">Escolher uma ideia</a></div>`;
  }, ideias2 = function() {
    const b = semAc($("#busca").value);
    $("#faixas").innerHTML = ["Todas", "Crianças", "Adolescentes", "Casais", "Família toda"].map((f) => `<button data-a="faixa" data-v="${f}" aria-pressed="${f === faixa}">${f}</button>`).join("");
    const l = PRONTAS.filter((p) => (faixa === "Todas" || p.faixa === faixa || p.faixa === "Todos" && faixa === "Família toda") && (!temaF || p.tema === temaF) && semAc(p.tit + p.tema + p.desc).includes(b));
    $("#conta").textContent = l.length === 1 ? "1 ideia" : l.length + " ideias";
    $("#mais").hidden = l.length <= quantas;
    listaIdeias = l;
    $("#prontas").innerHTML = l.slice(0, quantas).map((p) => cartao({ ...p, faixa: p.faixa === "Todos" ? "Todas as idades" : p.faixa }, `<button class="pri" data-a="usar" data-v="${p.k}" data-ir="exibir">Exibir já</button><button data-a="usar" data-v="${p.k}" data-ir="montar">Personalizar</button>`)).join("") || "<p>Nenhuma ideia encontrada. Tente outra palavra.</p>";
  }, roteiros2 = function() {
    $("#roteiros").innerHTML = ROTEIROS.map((r, i) => `<button class="z" data-a="roteiro" data-v="${i}">${ico(r.t)}<span><b>${r.tit}</b>${r.d}</span></button>`).join("");
  }, pessoas2 = function() {
    $("#pessoas").innerHTML = familia.pessoas.map((p) => `<span class="pes" style="background:${esc(p.cor)}">${esc(p.nome)}<button data-a="tirapes" data-v="${esc(p.id)}" aria-label="Remover ${esc(p.nome)}">✕</button></span>`).join("") || '<p class="mut">Nenhum nome cadastrado.</p>';
  }, faixaAgora2 = function() {
    const e = $("#agora"), p = aovivo && aovivo.por !== EU && Date.now() - aovivo.em < 108e5 && projetos.get(aovivo.id);
    e.hidden = !p;
    if (p) e.innerHTML = `<div class="in" style="width:100%"><strong>Em andamento agora: ${esc(p.tit)}</strong><button data-a="entrar" style="background:#1d1838;color:#fff">Participar</button></div>`;
  }, addPessoa2 = function(nome2) {
    nome2 = nome2.trim();
    if (!nome2) return false;
    if (!famOk) {
      toast2("Ainda conectando. Tente em alguns segundos.");
      return false;
    }
    const p = { id: uid(), nome: nome2, cor: CORES[familia.pessoas.length % 6] };
    familia.pessoas.push(p);
    salvarFamilia();
    pessoas2();
    return p;
  }, campo2 = function(s, i, [k, tipo, rot, dica]) {
    var _a2;
    const id = `c-${s.id}-${k}`, at = `id="${id}" data-i="${i}" data-k="${k}" data-tipo="${tipo}"`, ph = dica ? ` placeholder="${esc(dica)}"` : "";
    if (tipo === "text" || tipo === "url" || tipo === "number") return `<label>${rot}<input ${at}${ph} type="${tipo === "text" ? "text" : tipo}" ${tipo === "number" ? 'min="0" max="180"' : ""} value="${esc((_a2 = s[k]) != null ? _a2 : "")}"></label>`;
    if (tipo === "area") return `<label>${rot}<textarea ${at}${ph}>${esc(s[k])}</textarea></label>`;
    if (tipo === "lines") return `<label>${rot}<textarea ${at}${ph}>${esc((s[k] || []).join("\n"))}</textarea>${dica ? `<span class="mut sm" style="font-weight:400">${dica}</span>` : ""}</label>`;
    if (tipo === "quiz" || tipo === "pares") {
      const cs = tipo === "quiz" ? [["p", "Pergunta"], ["a", "Resposta certa"], ["b", "Resposta errada"], ["c", "Outra resposta errada"]] : [["a", "Um lado"], ["b", "O par"]];
      return `<div><strong>${rot}</strong><div style="margin-top:8px">${(s.itens || []).map((r, n) => `<div class="lr ${tipo === "pares" ? "d" : ""}">${cs.map(([c, l]) => `<input id="${id}-${n}-${c}" data-i="${i}" data-k="itens" data-n="${n}" data-c="${c}" data-tipo="linha" placeholder="${l}" aria-label="${l}" value="${esc(r[c])}">`).join("")}<button class="lin" data-a="tiralin" data-i="${i}" data-n="${n}" aria-label="Remover linha">${tipo === "quiz" ? "Remover pergunta" : "✕"}</button></div>`).join("")}</div><button style="background:var(--bg)" data-a="addlin" data-i="${i}">${tipo === "quiz" ? "Adicionar pergunta" : "Adicionar par"}</button></div>`;
    }
    const m = s.midia || [];
    return `<div><strong>${rot}</strong><div class="mid" style="margin:8px 0">${m.map((x, n) => `<figure>${midia(x, 0)}<button data-a="tiramid" data-i="${i}" data-n="${n}">Remover</button></figure>`).join("")}</div>${assets ? `<label class="btn" style="background:var(--bg);width:max-content;max-width:100%">Enviar ${tipo === "video" ? "vídeo" : "imagens"}<input type="file" class="arq" data-i="${i}" accept="${tipo}/*" ${tipo === "video" ? "" : "multiple"} style="position:absolute;opacity:0;width:1px;height:1px;min-height:0"></label>` : '<p class="mut sm">Este navegador não permite guardar arquivos.</p>'}</div>`.replace('accept="imagem/*"', 'accept="image/*"');
  }, painel2 = function() {
    if (aba === "branco") return Object.entries(T).map(([k, t]) => `<button class="add" data-a="addet" data-v="${k}">${ico(k)}<span>${t.n}<span>${t.d}</span></span></button>`).join("");
    const b = semAc(buscaMat), item = (o, a, i, sub) => `<button class="add" data-a="${a}" data-v="${i}">${ico(o.t)}<span>${esc(o.tit)}<span>${sub}</span></span></button>`;
    const cx = `<input id="bmat" type="search" placeholder="Buscar" aria-label="Buscar" value="${esc(buscaMat)}" style="margin-bottom:12px"><div id="rmat">`;
    if (aba === "banco") return cx + (BANCO.map((o, i) => semAc(o.tit + T[o.t].n + (o.texto || "")).includes(b) ? item(o, "addban", i, esc(o.texto || T[o.t].n)) : "").join("") || "Nada encontrado.") + "</div>";
    let cat = "";
    return cx + (L.map((o, i) => {
      if (!semAc(o.tit + " " + o.cat).includes(b)) return "";
      const h = o.cat !== cat ? `<h3 style="font-size:17px;margin:14px 0 8px">${o.cat}</h3>` : "";
      cat = o.cat;
      return h + item(o, "addjw", i, T[o.t].n);
    }).join("") || "Nada encontrado.") + "</div>";
  }, montar2 = function() {
    var _a2, _b2;
    const p = projetos.get(rota.id), e = $("#montar");
    if (!p) {
      e.innerHTML = falta();
      return;
    }
    const y = scrollY, foco = (_a2 = document.activeElement) == null ? void 0 : _a2.id;
    e.innerHTML = `<div class="bar"><div class="row"><a class="btn" style="background:var(--bg)" href="#projetos">Voltar</a><span id="salvo" class="sm" role="status">${sujos.has(p.id) ? "Salvando…" : "Salvo"}</span><a class="btn pri" style="margin-left:auto" href="#exibir-${esc(p.id)}">Exibir</a></div></div>
<div class="band" style="padding-top:26px"><div class="in" id="mcols"><div><div id="dados"><label>Título do projeto<input id="mtit" data-p="tit" value="${esc(p.tit)}"></label><label>Tema<input id="mtema" data-p="tema" value="${esc(p.tema)}"></label><label>Data<input id="mdata" type="date" data-p="data" value="${esc(p.data)}"></label></div>
<div class="row" style="justify-content:space-between;margin-bottom:14px"><h2 style="font-size:28px">Etapas</h2><span class="mut" id="tot">${p.s.length} etapas, ${total(p)} min</span></div>
<div>${p.s.map((s, i) => {
      const ab = abertas.has(s.id), t = T[s.t];
      return `<section class="et" id="e-${s.id}"><div class="cab">${ico(s.t)}<button class="abre" data-a="abre" data-v="${s.id}" aria-expanded="${ab}"><b>${esc(s.tit)}</b><span>${t.n}, ${+s.min || 0} min${s.quem && nome(s.quem) ? ", com " + esc(nome(s.quem)) : ""}</span></button><button class="mini" data-a="sobe" data-i="${i}" ${i ? "" : "disabled"} aria-label="Mover para cima">↑</button><button class="mini" data-a="desce" data-i="${i}" ${i < p.s.length - 1 ? "" : "disabled"} aria-label="Mover para baixo">↓</button></div>${ab ? `<div class="corpo"><label>Título da etapa<input id="c-${s.id}-tit" data-i="${i}" data-k="tit" data-tipo="text" value="${esc(s.tit)}"></label><div class="lr d" style="grid-template-columns:1fr 1fr;background:none;padding:0;margin:0"><label>Duração (min)<input id="c-${s.id}-min" type="number" min="0" max="180" data-i="${i}" data-k="min" data-tipo="number" value="${+s.min || 0}"></label><label>Quem conduz<select id="c-${s.id}-quem" data-i="${i}" data-k="quem" data-tipo="text"><option value="">Todos</option>${familia.pessoas.map((x) => `<option value="${esc(x.id)}" ${x.id === s.quem ? "selected" : ""}>${esc(x.nome)}</option>`).join("")}</select></label></div>${t.f.map((f) => campo2(s, i, f)).join("")}<div class="row"><button class="lin" data-a="dupet" data-i="${i}">Duplicar etapa</button><button class="lin" data-a="tiraet" data-i="${i}">Remover etapa</button></div></div>` : ""}</section>`;
    }).join("") || '<div class="vaz" style="margin:0"><h3>Comece adicionando uma etapa</h3><p>Escolha no painel: etapas em branco, atividades prontas ou materiais do jw.org.</p></div>'}</div>
<div class="row" style="margin-top:26px"><button class="lin" data-a="enviaproj">Enviar projeto</button><button class="lin" data-a="dup">Duplicar projeto</button><button class="lin" data-a="apaga">Excluir projeto</button></div></div>
<aside aria-label="Adicionar etapa"><h3 style="margin-bottom:12px">Adicionar etapa</h3><div class="tabs">${[["branco", "Em branco"], ["banco", "Atividades"], ["jw", "jw.org"]].map(([k, n]) => `<button data-a="aba" data-v="${k}" aria-pressed="${aba === k}">${n}</button>`).join("")}</div><div id="pn">${painel2()}</div></aside></div></div>`;
    scrollTo(0, y);
    if (foco) (_b2 = document.getElementById(foco)) == null ? void 0 : _b2.focus({ preventScroll: true });
  }, inserir2 = function(o) {
    const p = projetos.get(rota.id), s = etapa(o), f = p.s.length > 1 && p.s.at(-1).t === "oracao";
    p.s.splice(p.s.length - (f ? 1 : 0), 0, s);
    abertas = /* @__PURE__ */ new Set([s.id]);
    salvar2(p.id);
    montar2();
    const el = document.getElementById("e-" + s.id);
    el.scrollIntoView({ block: "center" });
    toast2(f ? "Etapa adicionada antes da oração final" : "Etapa adicionada");
  }, vez2 = function() {
    const e = $("#vez");
    if (e) e.innerHTML = familia.pessoas.length ? `<span class="sm">Respondendo:</span>` + familia.pessoas.map((p) => `<button data-a="eu" data-v="${esc(p.id)}" aria-pressed="${p.id === quemSou}">${esc(p.nome)}</button>`).join("") : `<form id="fvez" class="row"><input id="nvez" maxlength="30" placeholder="Seu nome" aria-label="Seu nome" style="width:150px"><button>Entrar</button></form>`;
  }, exibir2 = function() {
    const p = projetos.get(rota.id), e = $("#exibir");
    if (!p) {
      e.innerHTML = falta();
      return;
    }
    if (ESTUDO) document.title = p.tit;
    ouvirResp2(p.id);
    passo = Math.max(0, Math.min(passo, p.s.length + 1));
    const s = p.s[passo - 1], ult = passo > p.s.length;
    e.classList.toggle("tv", tv);
    e.style.setProperty("--f", s ? T[s.t].c : p.cor);
    let c;
    if (!passo) c = `<p style="font-weight:700">Adoração em família${dataBR(p.data) ? ", " + dataBR(p.data) : ""}</p><h1>${esc(p.tit)}</h1>${p.tema ? `<p class="per">${esc(p.tema)}</p>` : ""}${ESTUDO && !tv ? `<div><button class="pri" data-a="tv">${conexao ? "Parar transmissão" : "Transmitir para a TV"}</button></div>` : ""}<div class="row">${p.s.map((x, i) => `<button data-a="vai" data-v="${i + 1}" style="background:#ffffffb8">${esc(x.tit)}</button>`).join("")}</div>`;
    else if (ult) c = `<h1>Até o próximo estudo!</h1>${ESTUDO === "app" ? '<div><button class="pri" data-a="devolve">Guardar respostas e metas no aplicativo</button></div>' : ""}<div class="ops"><div class="cx" style="align-content:start"><h3>Participação de cada um</h3><div class="res" data-part="1"></div></div><div class="cx" style="align-content:start"><h3>Metas da semana</h3><div class="res" data-metas="1"></div></div></div>`;
    else c = `<div class="tag">${ico(s.t)}<span>${T[s.t].n}${+s.min ? `, ${+s.min} min` : ""}${nome(s.quem) ? `, com ${esc(nome(s.quem))}` : ""}</span></div><h2>${esc(s.tit)}</h2>${s.texto ? `<p style="max-width:60ch">${esc(s.texto)}</p>` : ""}${s.t !== "quem" ? bibl(s) : ""}${lig(s, ROT[s.t] || "Abrir link")}${gal(s)}${JOGO[s.t] ? JOGO[s.t]({ ...s, itens: s.itens || [] }) : ""}${pergs(s)}`;
    e.innerHTML = `<div class="bar">${ESTUDO === "app" ? '<button data-a="devolve">Guardar no aplicativo</button>' : ESTUDO ? '<button data-a="fechaaba">Fechar</button>' : `<a class="btn" href="#projetos">Sair</a><a class="btn" href="#montar-${esc(p.id)}">Editar</a>`}<button class="pri" data-a="tv"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8V5h18v14h-7M3 12a7 7 0 0 1 7 7M3 16a3 3 0 0 1 3 3"/></svg>${conexao ? "Parar transmissão" : "Transmitir para a TV"}</button><button data-a="cheia">Tela cheia</button><button data-a="fimtv">Sair do modo TV</button>${NAT && !NTV && !conexao ? '<button data-a="nonavegador">Abrir no navegador</button>' : ""}${local ? "" : `<button data-a="juntos" aria-pressed="${juntos}" title="Todos os aparelhos ficam na mesma etapa">Telas juntas</button>`}<div id="vez"></div></div><main id="palco">${c}</main><div id="pe"><button data-a="vai" data-v="${passo - 1}" ${passo ? "" : "disabled"}>Voltar</button><div id="pts">${Array.from({ length: p.s.length + 2 }, (_, i) => `<button data-a="vai" data-v="${i}" class="${i <= passo ? "v" : ""}" aria-label="Ir para a tela ${i + 1}" ${i === passo ? 'aria-current="step"' : ""}></button>`).join("")}</div><button data-a="vai" data-v="${passo + 1}" ${ult ? "disabled" : ""}>${passo ? "Avançar" : "Começar"}</button></div>`;
    if ((conexao == null ? void 0 : conexao.nat) && conexao.proj !== p.id) mandarProjeto2();
    vez2();
    pintarResp2();
  }, pintarResp2 = function() {
    espelhar2();
    if (rota.v !== "exibir") return;
    const lin = (r, x) => `<div style="background:${esc(cor(r.p))}"><span>${nome(r.p) ? `<b>${esc(nome(r.p))}:</b> ` : ""}${esc(r.x)}</span>${x ? "" : `<button data-a="tiraresp" data-v="${esc(r.id)}" aria-label="Apagar resposta">✕</button>`}</div>`;
    $$("[data-res]").forEach((e) => e.innerHTML = resp.filter((r) => r.k === e.dataset.res).map((r) => lin(r)).join(""));
    $$("[data-metas]").forEach((e) => e.innerHTML = resp.filter((r) => {
      var _a2;
      return (_a2 = r.k) == null ? void 0 : _a2.endsWith("_meta");
    }).map((r) => lin(r, 1)).join("") || "<p>Nenhuma meta registrada.</p>");
    $$("[data-placar]").forEach((e) => {
      const q = resp.filter((r) => r.q === e.dataset.placar);
      e.innerHTML = familia.pessoas.map((p) => ({ p, l: q.filter((r) => r.p === p.id) })).filter((o) => o.l.length).map((o) => `<div style="background:${esc(o.p.cor)}"><b>${esc(o.p.nome)}</b><span>${o.l.filter((r) => r.ok).length} de ${o.l.length} certas</span></div>`).join("") || "<p>Escolham um nome no topo antes de responder para ver os acertos aqui.</p>";
    });
    $$("[data-part]").forEach((e) => e.innerHTML = familia.pessoas.map((p) => {
      const n = resp.filter((r) => r.p === p.id && !r.papel).length;
      return `<div style="background:${esc(p.cor)}"><b>${esc(p.nome)}</b><span>${n === 1 ? "1 participação" : n + " participações"}</span></div>`;
    }).join("") || "<p>Cadastre os nomes da família para ver a participação.</p>");
    $$("[data-papel]").forEach((e) => {
      var _a2;
      return e.value = ((_a2 = resp.find((r) => r.id === e.dataset.papel)) == null ? void 0 : _a2.p) || "";
    });
  }, pararCron2 = function() {
    clearInterval(relogio);
    relogio = null;
  }, vai2 = function(n) {
    passo = n;
    pararCron2();
    exibir2();
    scrollTo(0, 0);
    if (juntos) transmitir();
  }, mostrar2 = function() {
    var _a2, _b2, _c2;
    const m = location.hash.match(/^#(montar|exibir)-([a-z0-9]+)$/), v = m ? m[1] : "casa";
    if (ESTUDO === "tv" && NAT && !projetos.has(m == null ? void 0 : m[2])) {
      espera2();
      return;
    }
    if (window.RECEPTOR && !projetos.has(m == null ? void 0 : m[2])) {
      $("#exibir").style.setProperty("--f", COR.sol);
      $("#exibir").innerHTML = '<main id="palco"><h1>Adoração em família</h1><p class="per">Recebendo o estudo…</p></main>';
      return;
    }
    if (ESTUDO && v !== "exibir") {
      location.replace("./");
      return;
    }
    if (rota.v !== v || rota.id !== (m == null ? void 0 : m[2])) {
      pararCron2();
      if (v === "exibir" && rota.id !== m[2]) {
        passo = 0;
        G = {};
      }
      if (v === "montar" && rota.id !== m[2]) abertas = /* @__PURE__ */ new Set();
      if (v !== "exibir") {
        juntos = tv = false;
        (_b2 = (_a2 = $("#dtv")).close) == null ? void 0 : _b2.call(_a2);
      }
    }
    if (NAT) {
      NAT.telaLigada(v === "exibir");
      if (v !== "exibir" && telaCheia) {
        telaCheia = false;
        NAT.telaCheia(false);
      }
    }
    const mudou = rota.v !== v;
    if (mudou && v === "exibir") $("#toast").hidden = true;
    rota = { v, id: m == null ? void 0 : m[2] };
    for (const x of ["casa", "montar", "exibir"]) $("#" + x).hidden = x !== v;
    if (v === "montar") montar2();
    if (v === "exibir") exibir2();
    if (v === "casa") {
      $("#montar").innerHTML = $("#exibir").innerHTML = "";
      casa2();
      if (mudou) (_c2 = document.getElementById(location.hash.slice(1))) == null ? void 0 : _c2.scrollIntoView();
    }
    if (mudou && v !== "casa" || location.hash === "#inicio") scrollTo(0, 0);
  }, tudo2 = function() {
    casa2();
    pessoas2();
    mostrar2();
  }, espelhar2 = function() {
    if (!conexao) return;
    clearTimeout(tEsp);
    tEsp = setTimeout(() => mandar({ passo, G, resp, familia, quemSou }), 40);
  }, guiaTv2 = function() {
    const u = navigator.userAgent, d = /iPhone|iPad/.test(u) || /Mac/.test(u) && navigator.maxTouchPoints > 1 ? "ios" : /Android/.test(u) ? "android" : "pc";
    $$("#dtv details").forEach((x) => {
      x.open = x.dataset.d === d;
      x.hidden = x.dataset.d === "cel" && local;
    });
    if (!$("#dtv").open) $("#dtv").showModal();
  }, espera2 = function() {
    const [nomeTv, ip] = NAT.tvEspera().split("\n"), e = $("#exibir");
    projetos.clear();
    rota = { v: "exibir" };
    NAT.telaLigada(true);
    $("#casa").hidden = $("#montar").hidden = true;
    e.hidden = false;
    e.classList.remove("rec");
    e.style.setProperty("--f", COR.sol);
    e.innerHTML = `<main id="palco"><h1>Pronto para receber o estudo</h1><p class="per">No celular, abra o aplicativo Adoração em família, toque em Exibir e depois em Transmitir para a TV.</p><div class="cx"><p>Esta TV aparece na lista como <b>${esc(nomeTv)}</b>.</p><p>${ip ? `Se não aparecer, digite no celular: <b>${esc(ip)}</b>` : "Conecte esta TV ao mesmo Wi-Fi do celular e abra o aplicativo de novo."}</p></div><div><button id="sotv" data-a="sonatv">Usar só na TV, sem celular</button></div></main>`;
    $("#sotv").focus();
  }, procurar2 = function() {
    const d = $("#dtvs");
    if (!d.open) d.showModal();
    $("#tvst").textContent = "Procurando TVs no seu Wi-Fi…";
    $("#tvs").innerHTML = "";
    $("#tvrep").hidden = true;
    NAT.tvBusca();
  }, ligarNat2 = function(ip) {
    $("#tvst").textContent = "Abrindo o estudo na TV… pode levar até 30 segundos.";
    NAT.tvConecta(ip);
  }, mandarProjeto2 = function() {
    const p = P();
    conexao.proj = p.id;
    mandar({ projeto: pacoteDe(p) });
    mandarMidia();
  }, telaDaTv2 = function() {
    var _a2, _b2;
    if (!NAT) $("#exibir").classList.add("rec");
    const partes = {};
    let antes = "";
    const chegou = async (o) => {
      if (o.projeto) {
        if (!certo(o.projeto) || !o.projeto.projetos[0]) return;
        projetos.clear();
        familia = { nome: "", pessoas: [] };
        antes = "";
        await guardarDados({ ...o.projeto, midia: {} });
        const id = [...projetos.keys()][0];
        if (!id) return;
        $("#exibir").classList.add("rec");
        passo = 0;
        G = {};
        tv = true;
        history.replaceState(null, "", "#exibir-" + id);
        mostrar2();
        return;
      }
      if (!projetos.size) return;
      if (o.d) {
        const [c, b] = o.d.split(","), x = atob(b), u = Uint8Array.from(x, (k2) => k2.charCodeAt(0));
        await (assets == null ? void 0 : assets.guardar(o.m, new Blob([u], { type: c.slice(5).split(";")[0] })));
        exibir2();
        return;
      }
      if ("y" in o) {
        scrollTo(0, o.y * rolagem());
        return;
      }
      if ("v" in o) {
        const v = $$("#palco video")[o.v];
        if (!v) return;
        if (Math.abs(v.currentTime - o.s) > 0.7) v.currentTime = o.s;
        if (o.p) v.pause();
        else v.play().catch(() => {
          v.muted = true;
          v.play().catch(() => {
          });
        });
        return;
      }
      const k = JSON.stringify([o.passo, o.G, o.familia]), mudou = passo !== o.passo;
      ({ resp, familia, quemSou } = o);
      passo = +o.passo || 0;
      G = puro(o.G);
      if (k !== antes) {
        antes = k;
        exibir2();
        if (mudou) scrollTo(0, 0);
      } else {
        vez2();
        pintarResp2();
      }
    };
    let vezDe = Promise.resolve();
    const junta = (texto) => {
      try {
        const { n, i, q, t } = JSON.parse(texto), l = partes[n] || (partes[n] = []);
        l[i] = t;
        if (l.filter((x) => x != null).length === q) {
          delete partes[n];
          const o = JSON.parse(l.join(""));
          vezDe = vezDe.then(() => chegou(o)).catch((x) => console.warn(x));
        }
      } catch (x) {
        console.warn(x);
      }
    };
    if (NAT) {
      window.tvChegou = () => {
        for (let l; l = NAT.tvProxima(); ) junta(l);
      };
      window.tvSaiu = () => {
        vezDe = vezDe.then(espera2);
      };
      window.tvChegou();
      return;
    }
    if (window.RECEPTOR) {
      const x = cast.framework.CastReceiverContext.getInstance();
      x.addCustomMessageListener(CANAL, (e) => junta(e.data.x));
      const o = new cast.framework.CastReceiverOptions();
      o.disableIdleTimeout = true;
      x.start(o);
      return;
    }
    const liga = (c) => {
      c.onmessage = (e) => junta(e.data);
      const oi = () => c.send("pronto");
      c.state === "connected" ? oi() : c.onconnect = oi;
    };
    (_b2 = (_a2 = navigator.presentation) == null ? void 0 : _a2.receiver) == null ? void 0 : _b2.connectionList.then((l) => {
      l.connections.forEach(liga);
      l.onconnectionavailable = (e) => liga(e.connection);
    });
  };
  var toast = toast2, salvar = salvar2, gravar = gravar2, ouvirResp = ouvirResp2, refs = refs2, criar = criar2, casa = casa2, ideias = ideias2, roteiros = roteiros2, pessoas = pessoas2, faixaAgora = faixaAgora2, addPessoa = addPessoa2, campo = campo2, painel = painel2, montar = montar2, inserir = inserir2, vez = vez2, exibir = exibir2, pintarResp = pintarResp2, pararCron = pararCron2, vai = vai2, mostrar = mostrar2, tudo = tudo2, espelhar = espelhar2, guiaTv = guiaTv2, espera = espera2, procurar = procurar2, ligarNat = ligarNat2, mandarProjeto = mandarProjeto2, telaDaTv = telaDaTv2;
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  const esc = (v) => String(v != null ? v : "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const uid = () => Math.random().toString(36).slice(2, 10);
  const mix = (a) => {
    a = [...a];
    for (let i = a.length; i > 1; ) {
      const j = Math.random() * i-- | 0;
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const href = (u) => /^https:\/\//.test(u || "") ? esc(u) : "";
  const ico = (t) => `<span class="ic" style="background:${T[t].c}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${T[t].i}"/></svg></span>`;
  const ESTUDO = window.RECEPTOR ? "tv" : new URLSearchParams(location.search).get("estudo"), PRE = ESTUDO === "app" ? "af:est:" : ESTUDO === "tv" ? "af:tv:" : "af:", SITE = "https://linotj77.github.io/tjfamilia/";
  const ls = { get(k, d) {
    var _a2;
    try {
      return (_a2 = JSON.parse(localStorage.getItem(PRE + k))) != null ? _a2 : d;
    } catch (e) {
      return d;
    }
  }, set(k, v) {
    try {
      localStorage.setItem(PRE + k, JSON.stringify(v));
      return true;
    } catch (e) {
      return false;
    }
  } };
  const hoje = () => {
    const d = /* @__PURE__ */ new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  const dataBR = (s) => /^\d{4}-\d\d-\d\d$/.test(s || "") ? s.split("-").reverse().join("/") : "";
  const EU = uid(), NAT = window.AppAndroid || null;
  NTV = !!((_a = NAT == null ? void 0 : NAT.ehTv) == null ? void 0 : _a.call(NAT));
  let db = null, assets = null, local = false, carregou = false, famOk = false;
  const projetos = /* @__PURE__ */ new Map();
  const sujos = /* @__PURE__ */ new Set();
  let familia = { nome: "", pessoas: [] }, aovivo = null;
  let resp = [], respDe = null, pararResp = null;
  let rota = { v: "casa" }, passo = 0, abertas = /* @__PURE__ */ new Set(), aba = "branco", buscaMat = "", faixa = "Todas", temaF = "", quantas = 24;
  let telaCheia = false, D = {}, G = {}, quemSou = ls.get("eu", ""), juntos = false, tv = ESTUDO === "tv", conexao = null, relogio = null;
  let pronto;
  const conectado = new Promise((r) => pronto = r);
  let tToast;
  const falhou = (e) => {
    console.warn(e);
    toast2("Não foi possível salvar. Confira a conexão e se você tem permissão para editar.");
  };
  const fila = {}, tempo = {};
  const marca = (m) => {
    const e = $("#salvo");
    if (e) e.textContent = m;
  };
  async function salvarFamilia() {
    try {
      local ? ls.set("familia", familia) : await db.doc("familia/dados").set(clone(familia));
    } catch (e) {
      falhou(e);
    }
  }
  async function guardarResp(id, d) {
    const p = respDe, novo = { ...d, em: Date.now() };
    await conectado;
    try {
      if (local) {
        resp = resp.filter((r) => r.id !== id).concat({ id, ...novo });
        ls.set("resp:" + p, resp);
        pintarResp2();
      } else await db.doc(`projetos/${p}/respostas/${id}`).set(novo);
      return true;
    } catch (e) {
      falhou(e);
      return false;
    }
  }
  async function tirarResp(id) {
    try {
      if (local) {
        resp = resp.filter((r) => r.id !== id);
        ls.set("resp:" + respDe, resp);
        pintarResp2();
      } else await db.doc(`projetos/${respDe}/respostas/${id}`).delete();
    } catch (e) {
      falhou(e);
    }
  }
  async function conectar() {
    var _a2, _b2, _c2;
    const lim = setTimeout(() => {
      if (!carregou) $("#aviso").textContent = "A conexão está demorando. O que você criar será salvo assim que ela voltar.";
    }, 1e4);
    try {
      db = (_c2 = await ((_b2 = (_a2 = window.claude) == null ? void 0 : _a2.use) == null ? void 0 : _b2.call(_a2, "db"))) != null ? _c2 : null;
    } catch (e) {
      db = null;
    }
    if (!db) {
      clearTimeout(lim);
      local = true;
      assets = window.midiaLocal || null;
      if (assets) await assets.pronto;
      await receberEstudo();
      carregou = famOk = true;
      ls.get("projetos", []).forEach((p) => {
        if (!projetos.has(p.id)) projetos.set(p.id, p);
      });
      familia = ls.get("familia", familia);
      $("#aviso").textContent = "Tudo fica salvo neste aparelho. Faça uma cópia de segurança de vez em quando.";
      pronto();
      tudo2();
      window.receberDoNavegador();
      if (ESTUDO === "tv") telaDaTv2();
      return;
    }
    pronto();
    db.collection("projetos").onSnapshot((s) => {
      var _a3, _b3, _c3;
      clearTimeout(lim);
      const vivos = /* @__PURE__ */ new Set();
      let mudou = false;
      s.docs.forEach((d) => {
        vivos.add(d.id);
        const n = d.data(), a = projetos.get(d.id);
        if (sujos.has(d.id)) return;
        if (!a || n.por !== EU && n.em !== a.em) {
          projetos.set(d.id, clone(n));
          if (rota.id === d.id) mudou = true;
        }
      });
      if (!((_a3 = s.metadata) == null ? void 0 : _a3.fromCache)) {
        for (const id of [...projetos.keys()]) if (!vivos.has(id) && !sujos.has(id) && projetos.get(id).em) {
          projetos.delete(id);
          if (rota.id === id) mudou = true;
        }
        carregou = true;
        $("#aviso").textContent = "";
      }
      casa2();
      if (mudou || !((_b3 = $("#" + rota.v)) == null ? void 0 : _b3.childElementCount)) {
        if (!/INPUT|TEXTAREA/.test((_c3 = document.activeElement) == null ? void 0 : _c3.tagName)) mostrar2();
      }
    }, () => {
      clearTimeout(lim);
      carregou = true;
      $("#aviso").textContent = "Não foi possível carregar os projetos agora. Recarregue a página para tentar de novo.";
      casa2();
      mostrar2();
    });
    db.doc("familia/dados").onSnapshot((s) => {
      var _a3;
      if (s.exists) familia = clone(s.data());
      if (!((_a3 = s.metadata) == null ? void 0 : _a3.fromCache)) famOk = true;
      pessoas2();
      if (rota.v === "exibir") vez2();
    }, () => {
    });
    db.doc("estado/aovivo").onSnapshot((s) => {
      aovivo = s.exists ? s.data() : null;
      faixaAgora2();
      if (juntos && aovivo && aovivo.por !== EU && rota.v === "exibir" && aovivo.id === rota.id && aovivo.passo !== passo) {
        passo = aovivo.passo;
        exibir2();
      }
    }, () => {
    });
    try {
      assets = await window.claude.use("assets");
    } catch (e) {
      assets = null;
    }
    if (rota.v === "montar") montar2();
  }
  const semAc = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const etapa = (s) => ({ id: uid(), min: 5, ...clone(s), itens: s.itens ? clone(s.itens) : [] });
  const total = (p) => p.s.reduce((a, s) => a + (+s.min || 0), 0);
  const cartao = (p, b) => `<article class="pj" style="background:${esc(p.cor)}"><h3>${esc(p.tit)}</h3><p class="sm">${[p.tema, p.faixa, dataBR(p.data), total(p) + " min"].filter(Boolean).map(esc).join(", ")}</p>${p.desc ? `<p>${esc(p.desc)}</p>` : ""}${p.s.length ? `<details><summary>${p.s.length} etapas</summary><ol>${p.s.map((s) => `<li>${esc(s.tit)}</li>`).join("")}</ol></details>` : "<p>Ainda sem etapas</p>"}<div class="row">${b}</div></article>`;
  let listaIdeias = [];
  const midia = (x, ctl = 1) => {
    var _a2, _b2;
    return x.tipo === "video" ? `<video src="${esc((_a2 = window.midiaLocal) == null ? void 0 : _a2.url(x.id))}" ${ctl ? "controls" : ""} playsinline preload="metadata"></video>` : `<img src="${esc((_b2 = window.midiaLocal) == null ? void 0 : _b2.url(x.id))}" alt="${esc(x.nome || "Imagem do projeto")}">`;
  };
  const falta = () => `<div class="band"><h2>${carregou ? "Projeto não encontrado" : "Carregando…"}</h2><p style="margin:14px 0">${carregou ? "Ele pode ter sido excluído." : ""}</p><a class="btn pri" href="${ESTUDO ? "./" : "#projetos"}">Ver projetos</a></div>`;
  async function reduzir(f) {
    if (!/^image\/(jpeg|png|webp)$/.test(f.type) || f.size < 7e5) return f;
    try {
      const b = await createImageBitmap(f), k = Math.min(1, 1800 / Math.max(b.width, b.height)), c = document.createElement("canvas");
      c.width = b.width * k;
      c.height = b.height * k;
      c.getContext("2d").drawImage(b, 0, 0, c.width, c.height);
      return await new Promise((r) => c.toBlob((x) => r(x || f), f.type === "image/png" ? "image/webp" : "image/jpeg", 0.86));
    } catch (e) {
      return f;
    }
  }
  async function enviar(inp) {
    const p = projetos.get(rota.id), s = p.s[+inp.dataset.i], fs = [...inp.files];
    for (const f of fs) {
      if (f.size > 32 * 1048576 && !f.type.startsWith("image/")) {
        toast2("Este vídeo passa de 32 MB. Use uma versão menor ou cole o link.");
        continue;
      }
      toast2("Enviando " + f.name + "…");
      try {
        const a = await assets.upload(await reduzir(f));
        (s.midia || (s.midia = [])).push({ id: a.id, tipo: f.type.startsWith("video/") ? "video" : "imagem", nome: f.name });
        salvar2(p.id);
        toast2("Arquivo adicionado");
      } catch (e) {
        toast2((e == null ? void 0 : e.message) || "O envio falhou. Tente de novo.");
      }
    }
    if (rota.v === "montar") montar2();
  }
  const nome = (id) => {
    var _a2;
    return ((_a2 = familia.pessoas.find((p) => p.id === id)) == null ? void 0 : _a2.nome) || "";
  };
  const cor = (id) => {
    var _a2;
    return ((_a2 = familia.pessoas.find((p) => p.id === id)) == null ? void 0 : _a2.cor) || "#e9e3f8";
  };
  const sorteia = () => familia.pessoas[Math.random() * familia.pessoas.length | 0];
  const pergs = (s) => (s.perg || []).filter((x) => x.trim()).map((x, n) => {
    const k = s.id + "_" + n;
    return `<div class="cx"><div class="row" style="justify-content:space-between"><p class="per">${esc(x)}</p>${familia.pessoas.length > 1 ? `<button data-a="sorteio" data-v="${k}" class="lin">Sortear quem responde</button>` : ""}</div><p id="s-${k}" style="font-weight:700" role="status"></p><div class="res" data-res="${k}"></div><form class="row" data-form="${k}"><input id="r-${k}" data-d="${k}" placeholder="Escreva uma resposta" aria-label="Resposta" value="${esc(D[k])}" style="flex:1 1 220px;width:auto"><button class="pri">Responder</button></form></div>`;
  }).join("");
  const lig = (s, r) => href(s.url) ? `<div><a class="btn pri" href="${href(s.url)}" target="_blank" rel="noopener">${r}</a></div>` : "";
  const bibl = (s) => {
    const l = refs2(s.ref);
    return l.length ? `<div class="row">${l.map((x) => x.u ? `<a class="btn" style="background:#fff" href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.r)}</a>` : `<span class="btn" style="background:#fff">${esc(x.r)}</span>`).join("")}</div>` : "";
  };
  const gal = (s) => {
    var _a2;
    return s.semMidia ? "<p>As imagens e os vídeos que você enviou aparecem só dentro do aplicativo, em Exibir aqui.</p>" : ((_a2 = s.midia) == null ? void 0 : _a2.length) ? `<div class="gal">${s.midia.map((x) => midia(x)).join("")}</div>` : "";
  };
  const mmss = (n) => `${n / 60 | 0}:${String(n % 60).padStart(2, "0")}`;
  const JOGO = {
    quiz(s) {
      var _a2;
      const it = s.itens.filter((x2) => x2.p && x2.a);
      if (!it.length) return "";
      const g = G[_a2 = s.id] || (G[_a2] = { n: 0, o: it.map((x2) => mix([x2.a, x2.b, x2.c].filter(Boolean))), r: null });
      if (g.o.length !== it.length) {
        delete G[s.id];
        return JOGO.quiz(s);
      }
      if (g.n >= it.length) return `<div class="cx"><p class="per">Fim do quiz!</p><div class="res" data-placar="${s.id}"></div><div><button data-a="zera" data-v="${s.id}">Jogar de novo</button></div></div>`;
      const x = it[g.n];
      return `<p>Pergunta ${g.n + 1} de ${it.length}</p><div class="cx"><p class="per">${esc(x.p)}</p></div><div class="ops">${g.o[g.n].map((o, i) => `<button data-a="opcao" data-s="${s.id}" data-n="${i}" class="${g.r == null ? "" : o === x.a ? "ok" : i === g.r ? "no" : ""}" ${g.r == null ? "" : "disabled"}>${esc(o)}</button>`).join("")}</div>${g.r == null ? "" : `<div class="row"><p style="font-weight:700">${g.o[g.n][g.r] === x.a ? "Isso mesmo!" : "A resposta certa é: " + esc(x.a)}</p><button class="pri" data-a="proxq" data-v="${s.id}">Próxima</button><button data-a="denovo" data-v="${s.id}">Outra pessoa responde</button></div>`}`;
    },
    quem(s) {
      var _a2;
      const d = (s.dicas || []).filter(Boolean), g = G[_a2 = s.id] || (G[_a2] = { n: 1, r: 0 });
      return `<div class="res">${d.slice(0, g.n).map((x) => `<p class="dica">${esc(x)}</p>`).join("")}</div>${g.r ? `<div class="cx"><h1>${esc(s.resp)}</h1></div>${bibl(s)}` : `<div class="row">${g.n < d.length ? `<button data-a="dica" data-v="${s.id}">Mais uma dica</button>` : ""}<button class="pri" data-a="revela" data-v="${s.id}">Mostrar resposta</button></div>`}`;
    },
    pares(s) {
      var _a2;
      const it = s.itens.filter((x) => x.a && x.b), g = G[_a2 = s.id] || (G[_a2] = { a: mix(it.map((_, i) => i)), b: mix(it.map((_, i) => i)), ok: [], sel: null });
      if (g.a.length !== it.length) {
        delete G[s.id];
        return JOGO.pares(s);
      }
      const col = (l) => `<div>${g[l].map((i) => `<button data-a="par" data-s="${s.id}" data-l="${l}" data-n="${i}" class="${g.ok.includes(i) ? "ok" : g.sel && g.sel[0] === l && g.sel[1] === i ? "sel" : ""}" ${g.ok.includes(i) ? "disabled" : ""}>${g.ok.includes(i) ? g.ok.indexOf(i) + 1 + ". " : ""}${esc(it[i][l])}</button>`).join("")}</div>`;
      return it.length ? `<div class="duo">${col("a")}${col("b")}</div>${g.ok.length === it.length ? `<div class="row"><p class="per">Todos os pares certos!</p><button data-a="zera" data-v="${s.id}">Jogar de novo</button></div>` : ""}` : "";
    },
    ordem(s) {
      var _a2;
      const it = s.itens.filter(Boolean), g = G[_a2 = s.id] || (G[_a2] = { m: mix(it.map((_, i) => i)), n: 0 });
      if (g.m.length !== it.length) {
        delete G[s.id];
        return JOGO.ordem(s);
      }
      return `<div class="res">${it.slice(0, g.n).map((x, i) => `<p class="dica" style="background:#1d1838;color:#fff">${i + 1}. ${esc(x)}</p>`).join("")}</div><div class="ops">${g.m.filter((i) => i >= g.n).map((i) => `<button data-a="ord" data-v="${s.id}" data-n="${i}">${esc(it[i])}</button>`).join("")}</div>${it.length && g.n === it.length ? `<div class="row"><p class="per">História completa!</p><button data-a="zera" data-v="${s.id}">Jogar de novo</button></div>` : ""}`;
    },
    teatro(s) {
      const it = s.itens.filter(Boolean);
      return it.length ? `<div class="cx">${it.map((x, i) => `<div class="row" style="justify-content:space-between"><span class="per">${esc(x)}</span>${familia.pessoas.length ? `<select id="pp-${s.id}-${i}" data-papel="${s.id}_papel_${i}" aria-label="Quem faz ${esc(x)}" style="width:auto;min-width:150px"><option value="">Escolher</option>${familia.pessoas.map((p) => `<option value="${esc(p.id)}">${esc(p.nome)}</option>`).join("")}</select>` : ""}</div>`).join("")}</div>${familia.pessoas.length ? `<div><button data-a="papeis" data-v="${s.id}">Sortear papéis</button></div>` : "<p>Cadastre os nomes no topo para distribuir os papéis.</p>"}` : "";
    },
    atividade(s) {
      var _a2;
      const g = G[_a2 = s.id] || (G[_a2] = { c: {}, t: (+s.cron || 0) * 60 }), ck = (x, i, l) => `<label class="chk"><input type="checkbox" data-ck="${s.id}" data-n="${l}${i}" ${g.c[l + i] ? "checked" : ""}><span>${esc(x)}</span></label>`, m = (s.mat || []).filter(Boolean), ps = (s.passos || []).filter(Boolean);
      return `${m.length || ps.length ? `<div class="ops">${m.length ? `<div class="cx" style="align-content:start"><h3>Materiais</h3>${m.map((x, i) => ck(x, i, "m")).join("")}</div>` : ""}${ps.length ? `<div class="cx" style="align-content:start"><h3>Passo a passo</h3>${ps.map((x, i) => ck(x, i, "p")).join("")}</div>` : ""}</div>` : ""}${+s.cron ? `<div class="row"><span id="rel" role="timer">${mmss(g.t)}</span><button class="pri" data-a="cron" data-v="${s.id}">${relogio ? "Pausar" : "Iniciar"}</button><button data-a="zeracron" data-v="${s.id}">Zerar</button></div>` : ""}`;
    },
    meta(s) {
      return `${(s.itens || []).filter(Boolean).length ? `<div class="ops">${s.itens.filter(Boolean).map((x, i) => `<button data-a="meta" data-v="${s.id}" data-n="${i}">${esc(x)}</button>`).join("")}</div>` : ""}<div class="cx"><p class="per">Nossas metas</p><div class="res" data-res="${s.id}_meta"></div><form class="row" data-form="${s.id}_meta"><input id="r-${s.id}_meta" data-d="${s.id}_meta" placeholder="Escreva sua meta" aria-label="Sua meta" value="${esc(D[s.id + "_meta"])}" style="flex:1 1 220px;width:auto"><button class="pri">Adicionar</button></form></div>`;
    }
  };
  const ROT = { cantico: "Abrir a música", video: "Assistir ao vídeo", materia: "Abrir a matéria", atividade: "Abrir a atividade" };
  const transmitir = () => db == null ? void 0 : db.doc("estado/aovivo").set({ id: rota.id, passo, em: Date.now(), por: EU }).catch(falhou);
  addEventListener("hashchange", mostrar2);
  const P = () => projetos.get(rota.id), muda = () => {
    salvar2(rota.id);
    montar2();
  };
  const paraTexto = (b) => new Promise((ok, no) => {
    const f = new FileReader();
    f.onload = () => ok(f.result);
    f.onerror = no;
    f.readAsDataURL(b);
  });
  async function pacote(ps, tudo3) {
    const midia2 = {};
    for (const p of ps) for (const s of p.s) for (const m of s.midia || []) {
      const b = await (assets == null ? void 0 : assets.ler(m.id));
      if (b && !midia2[m.id]) midia2[m.id] = await paraTexto(b);
    }
    return new Blob([JSON.stringify({ app: "adoracao-em-familia", v: 1, projetos: ps, midia: midia2, ...tudo3 ? { familia, respostas: Object.fromEntries(ps.map((p) => [p.id, ls.get("resp:" + p.id, [])])) } : {} })], { type: "application/json" });
  }
  async function entregar(blob, nomeArq, enviar2) {
    var _a2;
    if (NAT) {
      const t = await blob.text();
      NAT.comeca(nomeArq);
      for (let i = 0; i < t.length; ) {
        let f2 = Math.min(t.length, i + 262144);
        if (f2 < t.length && /[\uD800-\uDBFF]/.test(t[f2 - 1])) f2--;
        NAT.parte(t.slice(i, f2));
        i = f2;
      }
      if (!NAT.termina(!!enviar2)) toast2("Não foi possível criar o arquivo.");
      return;
    }
    const f = new File([blob], nomeArq, { type: "application/json" });
    if (/Android|iPhone|iPad/.test(navigator.userAgent) && ((_a2 = navigator.canShare) == null ? void 0 : _a2.call(navigator, { files: [f] }))) {
      try {
        await navigator.share({ files: [f], title: nomeArq });
        return;
      } catch (e) {
        if (e.name === "AbortError") return;
      }
    }
    const u = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = u;
    a.download = nomeArq;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 6e4);
    toast2("Arquivo salvo: " + nomeArq);
  }
  const textoOk = (v) => typeof v === "string" ? v : "", idOk = (v) => /^[a-z0-9]{1,40}$/.test(v), corOk = (v) => /^#[0-9a-f]{3,8}$/i.test(v) ? v : CORES[0];
  const limpar = (p) => ({ ...p, tit: textoOk(p.tit) || "Projeto", tema: textoOk(p.tema), data: textoOk(p.data), cor: corOk(p.cor), s: p.s.filter((s) => s && Object.hasOwn(T, s.t) && idOk(s.id)) });
  const certo = (d) => (d == null ? void 0 : d.app) === "adoracao-em-familia" && Array.isArray(d.projetos);
  async function guardarDados(d) {
    var _a2, _b2;
    const ps = d.projetos.filter((p) => idOk(p == null ? void 0 : p.id) && Array.isArray(p.s)).map(limpar);
    for (const [id, t] of Object.entries(d.midia || {})) if (/^[\w-]{1,80}$/.test(id) && /^data:(image|video)\//.test(t)) {
      const [c, b] = t.split(","), x = atob(b), u = new Uint8Array(x.length);
      for (let i = 0; i < x.length; i++) u[i] = x.charCodeAt(i);
      await (assets == null ? void 0 : assets.guardar(id, new Blob([u], { type: c.slice(5).split(";")[0] })));
    }
    for (const p of ps) projetos.set(p.id, p);
    if (ps.length && !ls.set("projetos", [...projetos.values()])) throw 1;
    for (const [id, l] of Object.entries(d.respostas || {})) if (idOk(id) && Array.isArray(l)) {
      const m = new Map(ls.get("resp:" + id, []).map((x) => [x.id, x]));
      for (const x of l) if (x && idOk(String(x.id).replace(/_/g, "")) && !(((_a2 = m.get(x.id)) == null ? void 0 : _a2.em) >= x.em)) m.set(x.id, x);
      if (!ls.set("resp:" + id, [...m.values()].sort((x, y) => x.em - y.em))) throw 1;
    }
    for (const p of ((_b2 = d.familia) == null ? void 0 : _b2.pessoas) || []) if (idOk(p == null ? void 0 : p.id) && !familia.pessoas.some((x) => x.id === p.id)) familia.pessoas.push({ id: p.id, nome: textoOk(p.nome).slice(0, 30), cor: corOk(p.cor) });
    ls.set("familia", familia);
    respDe = null;
    return ps.length;
  }
  async function importar(f) {
    try {
      const d = JSON.parse(await f.text());
      if (!certo(d)) throw 0;
      await conectado;
      const n = await guardarDados(d);
      casa2();
      pessoas2();
      toast2(n === 1 ? "1 projeto recebido" : n + " projetos recebidos");
    } catch (e) {
      toast2(e === 1 ? "Não há espaço neste aparelho para guardar tudo." : "Este arquivo não é uma cópia deste aplicativo.");
    }
  }
  const passaPor = async (dados, fluxo) => new Uint8Array(await new Response(new Blob([dados]).stream().pipeThrough(fluxo)).arrayBuffer());
  async function fechar64(o) {
    const u = await passaPor(JSON.stringify(o), new CompressionStream("gzip"));
    let s = "";
    for (const x of u) s += String.fromCharCode(x);
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  async function abrir64(t) {
    const s = atob(t.replace(/-/g, "+").replace(/_/g, "/"));
    return JSON.parse(new TextDecoder().decode(await passaPor(Uint8Array.from(s, (c) => c.charCodeAt(0)), new DecompressionStream("gzip"))));
  }
  async function abrirEstudo(id, navegador) {
    const p = projetos.get(id), aqui = () => {
      location.hash = "exibir-" + id;
    };
    if (!p) return;
    if (rota.v === "casa") casa2();
    if (navigator.standalone || !local || NAT && !navegador) return aqui();
    if (NAT) {
      try {
        const s = p.s.map(({ midia: midia2, ...x }) => (midia2 == null ? void 0 : midia2.length) ? { ...x, semMidia: true } : x);
        const url = SITE + "?estudo=app#e=" + await fechar64({ app: "adoracao-em-familia", v: 1, projetos: [{ ...p, s }], familia, respostas: { [id]: ls.get("resp:" + id, []) } });
        if (url.length < 4e5 && NAT.abrirEstudo(url)) toast2("Estudo aberto no navegador", "Exibir aqui", aqui);
        else aqui();
      } catch (e) {
        console.warn(e);
        aqui();
      }
      return;
    }
    if (sujos.has(id)) {
      p.em = Date.now();
      p.por = EU;
      if (!ls.set("projetos", [...projetos.values()])) return aqui();
    }
    const w = window.open("./?estudo=1#exibir-" + id, "estudo-" + id);
    w == null ? void 0 : w.focus();
    w ? toast2("Estudo aberto em outra aba", "Exibir aqui", aqui) : aqui();
  }
  async function receberEstudo() {
    if (!/^(app|tv)$/.test(ESTUDO) || !location.hash.startsWith("#e=")) return;
    try {
      const d = await abrir64(location.hash.slice(3));
      if (!certo(d) || !d.projetos[0]) throw 0;
      projetos.clear();
      familia = { nome: "", pessoas: [] };
      await guardarDados({ ...d, midia: {} });
      history.replaceState(null, "", "#exibir-" + d.projetos[0].id);
    } catch (e) {
      console.warn(e);
    }
  }
  window.receberDoNavegador = async () => {
    var _a2;
    const u = (_a2 = NAT == null ? void 0 : NAT.recebido) == null ? void 0 : _a2.call(NAT);
    if (!u) return;
    if (u.startsWith("adoracaofamilia://tv")) {
      await conectado;
      const id = u.split("#")[1];
      if (projetos.has(id)) {
        location.hash = "exibir-" + id;
        mostrar2();
        procurar2();
      }
      return;
    }
    try {
      const d = await abrir64(u.slice(u.indexOf("#") + 1));
      if (!certo(d)) throw 0;
      await conectado;
      const respostas = Object.fromEntries(Object.entries(d.respostas || {}).filter(([id2]) => projetos.has(id2))), id = Object.keys(respostas)[0];
      if (!id) {
        toast2("O projeto deste estudo não está mais no aplicativo.");
        return;
      }
      toast2('Respostas de "' + projetos.get(id).tit + '"', "Guardar", async () => {
        try {
          await guardarDados({ projetos: [], respostas, familia: d.familia });
          pessoas2();
          mostrar2();
          toast2("Respostas guardadas");
        } catch (e) {
          toast2("Não há espaço neste aparelho para guardar tudo.");
        }
      });
      clearTimeout(tToast);
    } catch (e) {
      toast2("Não foi possível ler as respostas.");
    }
  };
  document.addEventListener("click", (e) => {
    const l = e.target.closest('a[href^="#exibir-"]');
    if (l && !ESTUDO && local && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      abrirEstudo(l.hash.slice(8));
    }
  });
  addEventListener("storage", (e) => {
    var _a2, _b2;
    if (!local || !((_a2 = e.key) == null ? void 0 : _a2.startsWith(PRE))) return;
    const k = e.key.slice(PRE.length), livre = !/INPUT|TEXTAREA|SELECT/.test((_b2 = document.activeElement) == null ? void 0 : _b2.tagName);
    if (k === "familia") {
      familia = ls.get("familia", familia);
      pessoas2();
      if (rota.v === "exibir" && livre) vez2();
      pintarResp2();
    }
    if (k === "resp:" + respDe) {
      resp = ls.get(k, []);
      pintarResp2();
    }
    if (k === "projetos") {
      const l = ls.get("projetos", []), v = new Set(l.map((p) => p.id));
      l.forEach((p) => {
        if (!sujos.has(p.id)) projetos.set(p.id, p);
      });
      [...projetos.keys()].forEach((i) => {
        if (!v.has(i) && !sujos.has(i)) projetos.delete(i);
      });
      casa2();
      if (livre && rota.v !== "casa") mostrar2();
    }
  });
  const pacoteDe = (p) => ({ app: "adoracao-em-familia", v: 1, projetos: [p], familia, respostas: { [p.id]: resp } });
  async function mandar(o) {
    const c = conexao, t = JSON.stringify(o), n = uid(), q = Math.ceil(t.length / 8e3);
    for (let i = 0; i < q && c === conexao && (c == null ? void 0 : c.state) === "connected"; i++) {
      c.send(JSON.stringify({ n, i, q, t: t.slice(i * 8e3, i * 8e3 + 8e3) }));
      if (i % 20 === 19) await new Promise((r) => setTimeout(r, 30));
    }
  }
  let tEsp;
  async function mandarMidia() {
    var _a2;
    for (const s of ((_a2 = P()) == null ? void 0 : _a2.s) || []) for (const m of s.midia || []) {
      const b = await (assets == null ? void 0 : assets.ler(m.id));
      if (b && conexao) await mandar({ m: m.id, d: await paraTexto(b) });
    }
  }
  let tentou = false;
  const CANAL = "urn:x-cast:br.adoracaoemfamilia";
  let castOk = null;
  if (window.CAST_ID && !NAT && ESTUDO !== "tv") {
    window.__onGCastApiAvailable = (ok) => {
      castOk = false;
      if (!ok) return;
      const x = cast.framework.CastContext.getInstance();
      x.setOptions({ receiverApplicationId: window.CAST_ID, autoJoinPolicy: chrome.cast.AutoJoinPolicy.PAGE_SCOPED });
      x.addEventListener(cast.framework.CastContextEventType.SESSION_STATE_CHANGED, (e) => {
        if (e.sessionState === "SESSION_ENDED" && (conexao == null ? void 0 : conexao.cast)) {
          conexao.state = "closed";
          conexao = null;
          if (rota.v === "exibir") exibir2();
          toast2("Transmissão encerrada");
        }
      });
      castOk = true;
    };
    const s = document.createElement("script");
    s.src = "https://www.gstatic.com/cv/js/sender/v1/cast_sender.js?loadCastFramework=1";
    s.onerror = () => {
      castOk = false;
    };
    document.head.append(s);
  } else castOk = false;
  async function buscarCast() {
    const x = cast.framework.CastContext.getInstance();
    try {
      await x.requestSession();
      const s = x.getCurrentSession();
      if (!s) throw "cancel";
      conexao = { nat: true, cast: true, state: "connected", send: (t) => s.sendMessage(CANAL, { x: t }).catch((e) => console.warn(e)), terminate: () => x.endCurrentSession(true) };
      exibir2();
      toast2("O estudo está na TV. Use esta aba como controle.");
    } catch (e) {
      console.warn(e);
      toast2(e === "cancel" ? "Nenhuma TV foi escolhida." : e === "receiver_unavailable" ? "Nenhuma TV encontrada neste Wi-Fi." : "Não consegui abrir o estudo na TV.", "Outras formas", guiaTv2);
    }
  }
  async function buscarTv() {
    const p = P();
    toast2("Procurando TVs…");
    try {
      const c = await new PresentationRequest([new URL("./?estudo=tv#e=" + await fechar64(pacoteDe(p)), location.href).href]).start();
      conexao = c;
      const inicio = () => {
        espelhar2();
        toast2("O estudo está na TV. Use esta aba como controle.");
      };
      const fim = () => {
        if (conexao !== c) return;
        conexao = null;
        if (rota.v === "exibir") exibir2();
        toast2("Transmissão encerrada");
      };
      c.onmessage = (e) => {
        if (e.data === "pronto") {
          espelhar2();
          mandarMidia();
        }
      };
      c.onconnect = inicio;
      c.onclose = c.onterminate = fim;
      if (c.state === "connected") inicio();
      exibir2();
    } catch (e) {
      console.warn(e);
      toast2(e.name === "NotFoundError" ? "Nenhuma TV encontrada neste Wi-Fi." : e.name === "NotAllowedError" || e.name === "AbortError" ? "Nenhuma TV foi escolhida." : "Este navegador não conseguiu buscar a TV.", "Outras formas", guiaTv2);
    }
  }
  const rolagem = () => {
    const m = document.documentElement;
    return m.scrollHeight - innerHeight;
  };
  let tRol;
  addEventListener("scroll", () => {
    if (conexao && !tRol) tRol = setTimeout(() => {
      tRol = 0;
      mandar({ y: scrollY / Math.max(1, rolagem()) });
    }, 120);
  });
  for (const t of ["play", "pause", "seeked"]) document.addEventListener(t, (e) => {
    const i = $$("#palco video").indexOf(e.target);
    if (!conexao || i < 0) return;
    e.target.muted = true;
    mandar({ v: i, p: e.target.paused, s: e.target.currentTime });
  }, true);
  const puro = (x, k) => Array.isArray(x) ? x.map((y) => puro(y, k)) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).filter(([c]) => /^\w{1,60}$/.test(c)).map(([c, y]) => [c, puro(y, c)])) : typeof x === "string" && k !== "o" && !/^\w*$/.test(x) ? "" : x;
  window.tvAchou = (fimBusca) => {
    let l = [];
    try {
      l = JSON.parse(NAT.tvLista());
    } catch (e) {
    }
    $("#tvs").innerHTML = l.map((t) => `<button class="pri" data-a="tvesta" data-v="${esc(t.ip)}">${esc(t.nome)}${t.ip.startsWith("cast:") ? "" : " (aplicativo aberto na TV)"}</button>`).join("");
    $("#tvst").textContent = l.length ? "Toque na sua TV:" : fimBusca ? "Ainda não achei nenhuma TV. Ela está ligada e no mesmo Wi-Fi?" : "Procurando TVs no seu Wi-Fi…";
    if (fimBusca) $("#tvrep").hidden = false;
  };
  window.tvEstado = (e) => {
    if (e === "ligada") {
      const c = conexao = { nat: true, state: "connected", send: (x) => NAT.tvManda(x), terminate() {
        c.state = "terminated";
        conexao = null;
        NAT.tvFecha();
        if (rota.v === "exibir") exibir2();
        toast2("Transmissão encerrada");
      } };
      $("#dtvs").close();
      if (rota.v === "exibir") exibir2();
      toast2("O estudo está na TV. Use o celular como controle.");
    } else if (e.startsWith("recusou")) {
      $("#tvst").textContent = `Achei a TV, mas ela não abriu o estudo (código ${e.slice(8)}). Tire a TV da energia por 10 segundos, ligue e tente de novo.`;
      $("#tvrep").hidden = false;
    } else if (e === "falhou") {
      $("#tvst").textContent = "Não consegui conectar à TV. Veja se ela está ligada e no mesmo Wi-Fi.";
      $("#tvrep").hidden = false;
    } else if (conexao == null ? void 0 : conexao.nat) {
      conexao.state = "closed";
      conexao = null;
      if (rota.v === "exibir") exibir2();
      toast2("A conexão com a TV caiu", "Conectar", procurar2);
    }
  };
  let pedidoInstalar = null;
  addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    pedidoInstalar = e;
  });
  addEventListener("appinstalled", () => {
    $$(".sonavegador").forEach((x) => x.hidden = true);
    toast2("Aplicativo instalado");
  });
  if (matchMedia("(display-mode: standalone)").matches || navigator.standalone) $("#instalar").hidden = true;
  if (NTV) $("#voltatv").hidden = false;
  if (NAT) $$(".sonavegador").forEach((x) => x.remove());
  else $("#conectatv").remove();
  const A = {
    async copia() {
      entregar(await pacote([...projetos.values()], true), "adoracao-em-familia-copia.json");
    },
    async enviaproj() {
      const p = P();
      entregar(await pacote([p]), (semAc(p.tit).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "projeto") + ".json", true);
    },
    async instala() {
      if (pedidoInstalar) {
        pedidoInstalar.prompt();
        pedidoInstalar = null;
        return;
      }
      $("#comoinst").hidden = !$("#comoinst").hidden;
    },
    novo() {
      location.hash = "montar-" + criar2({ tit: "Novo projeto", s: [] });
    },
    faixa(d) {
      faixa = d.v;
      quantas = 24;
      ideias2();
    },
    mais() {
      var _a2, _b2;
      const n = quantas;
      quantas += 24;
      ideias2();
      (_b2 = (_a2 = $$("#prontas .pj")[n]) == null ? void 0 : _a2.querySelector("button")) == null ? void 0 : _b2.focus({ preventScroll: true });
    },
    surpresa() {
      const p = listaIdeias[Math.random() * listaIdeias.length | 0];
      if (p) {
        $("#busca").value = p.tit;
        faixa = "Todas";
        temaF = $("#tema").value = "";
        quantas = 24;
        ideias2();
        $("#ideias").scrollIntoView();
      }
    },
    usar(d) {
      const id = criar2(PRONTAS.find((p) => p.k === d.v));
      d.ir === "exibir" ? abrirEstudo(id) : location.hash = "montar-" + id;
    },
    roteiro(d) {
      const r = ROTEIROS[d.v];
      location.hash = "montar-" + criar2({ tit: +d.v ? r.tit : "Novo projeto", s: r.s });
    },
    tirapes(d) {
      if (!famOk) return;
      const a = familia.pessoas;
      familia.pessoas = a.filter((p) => p.id !== d.v);
      salvarFamilia();
      pessoas2();
      toast2("Nome removido", "Desfazer", () => {
        familia.pessoas = a;
        salvarFamilia();
        pessoas2();
      });
    },
    entrar() {
      const n = aovivo.passo;
      location.hash = "exibir-" + aovivo.id;
      mostrar2();
      passo = n;
      juntos = true;
      exibir2();
    },
    aba(d) {
      aba = d.v;
      buscaMat = "";
      montar2();
    },
    abre(d) {
      abertas.has(d.v) ? abertas.delete(d.v) : abertas.add(d.v);
      montar2();
    },
    sobe(d) {
      const s = P().s, i = +d.i;
      [s[i - 1], s[i]] = [s[i], s[i - 1]];
      muda();
    },
    desce(d) {
      const s = P().s, i = +d.i;
      [s[i + 1], s[i]] = [s[i], s[i + 1]];
      muda();
    },
    dupet(d) {
      const s = P().s, n = { ...clone(s[d.i]), id: uid() };
      s.splice(+d.i + 1, 0, n);
      abertas = /* @__PURE__ */ new Set([n.id]);
      muda();
    },
    tiraet(d) {
      const p = P(), i = +d.i, [x] = p.s.splice(i, 1);
      muda();
      toast2("Etapa removida", "Desfazer", () => {
        p.s.splice(i, 0, x);
        salvar2(p.id);
        if (rota.v === "montar") montar2();
      });
    },
    addlin(d) {
      P().s[d.i].itens.push({ p: "", a: "", b: "", c: "" });
      muda();
    },
    tiralin(d) {
      P().s[d.i].itens.splice(+d.n, 1);
      muda();
    },
    tiramid(d) {
      P().s[d.i].midia.splice(+d.n, 1);
      muda();
    },
    addet(d) {
      inserir2({ t: d.v, tit: T[d.v].n, itens: d.v === "quiz" || d.v === "pares" ? [{ p: "", a: "", b: "", c: "" }] : [] });
    },
    addban(d) {
      inserir2(BANCO[d.v]);
    },
    addjw(d) {
      const o = L[d.v];
      inserir2({ t: o.t, tit: o.tit, min: 10, url: o.url, perg: o.t === "cantico" ? [] : ["O que você aprendeu?"] });
    },
    dup() {
      const p = P();
      location.hash = "montar-" + criar2({ ...clone(p), tit: p.tit + " (cópia)" });
    },
    apaga(d, b) {
      if (!b.dataset.sim) {
        b.dataset.sim = 1;
        b.className = "pri";
        b.textContent = "Confirmar exclusão";
        return;
      }
      const id = rota.id, p = P();
      clearTimeout(tempo[id]);
      sujos.delete(id);
      (fila[id] || Promise.resolve()).then(async () => {
        try {
          if (local) {
            projetos.delete(id);
            ls.set("projetos", [...projetos.values()]);
            ls.set("resp:" + id, []);
          } else {
            const r = await db.collection(`projetos/${id}/respostas`).get();
            for (const x of r.docs) await db.doc(`projetos/${id}/respostas/${x.id}`).delete();
            await db.doc("projetos/" + id).delete();
            projetos.delete(id);
          }
          location.hash = "projetos";
          toast2('Projeto "' + p.tit + '" excluído');
        } catch (e) {
          falhou(e);
        }
      });
    },
    vai(d) {
      vai2(+d.v);
    },
    cheia() {
      var _a2, _b2;
      if (NAT) {
        telaCheia = !telaCheia;
        NAT.telaCheia(telaCheia);
        return;
      }
      document.fullscreenElement ? document.exitFullscreen() : (_b2 = (_a2 = document.documentElement).requestFullscreen) == null ? void 0 : _b2.call(_a2).catch(() => toast2("Este aparelho não permite tela cheia aqui."));
    },
    tv() {
      const u = navigator.userAgent;
      if (conexao) {
        conexao.terminate();
        return;
      }
      if (NAT) {
        procurar2();
        return;
      }
      if (/Android/.test(u) && ESTUDO === "app") {
        location.href = "adoracaofamilia://tv#" + rota.id;
        toast2("Abrindo a busca de TVs no aplicativo", "Usar o Chrome", () => castOk ? buscarCast() : guiaTv2());
        return;
      }
      if (castOk) {
        buscarCast();
        return;
      }
      if (castOk === null && !tentou) {
        tentou = true;
        toast2("Preparando a transmissão. Toque de novo em 5 segundos.");
        return;
      }
      if (/Android|iPhone|iPad/.test(u) || !window.PresentationRequest) {
        guiaTv2();
        return;
      }
      buscarTv();
    },
    voltatv() {
      location.replace("index.html?estudo=tv");
    },
    fechaaba() {
      window.close();
      setTimeout(() => location.replace("./"), 300);
    },
    async devolve() {
      const id = rota.id;
      location.href = "adoracaofamilia://respostas#" + await fechar64({ app: "adoracao-em-familia", v: 1, projetos: [], familia, respostas: { [id]: resp } });
      toast2("No aplicativo, toque em Guardar para confirmar");
    },
    nonavegador() {
      abrirEstudo(rota.id, true);
    },
    pelochrome() {
      $("#dtvs").close();
      abrirEstudo(rota.id, true);
    },
    tvip() {
      const v = $("#ipt").value.trim();
      if (v) ligarNat2(v);
    },
    tvesta(d) {
      ligarNat2(d.v);
    },
    tvdenovo() {
      procurar2();
    },
    fechatvs() {
      $("#dtvs").close();
    },
    outras() {
      $("#dtvs").close();
      guiaTv2();
    },
    sonatv() {
      location.replace("./");
    },
    conectatv() {
      NAT == null ? void 0 : NAT.transmitir();
    },
    fechatv() {
      $("#dtv").close();
    },
    modotv() {
      var _a2, _b2;
      $("#dtv").close();
      tv = true;
      exibir2();
      if (NAT) {
        telaCheia = true;
        NAT.telaCheia(true);
      } else if (!document.fullscreenElement) (_b2 = (_a2 = document.documentElement).requestFullscreen) == null ? void 0 : _b2.call(_a2).catch(() => {
      });
    },
    controle() {
      $("#dtv").close();
      if (!juntos) A.juntos();
    },
    fimtv() {
      tv = false;
      if (NAT) {
        telaCheia = false;
        NAT.telaCheia(false);
      } else if (document.fullscreenElement) document.exitFullscreen();
      exibir2();
    },
    juntos() {
      juntos = !juntos;
      if (juntos) {
        transmitir();
        toast2("Agora todas as telas com este botão ligado mudam de etapa juntas");
      }
      exibir2();
    },
    eu(d) {
      quemSou = quemSou === d.v ? "" : d.v;
      ls.set("eu", quemSou);
      vez2();
      espelhar2();
    },
    sorteio(d) {
      const p = sorteia();
      quemSou = p.id;
      vez2();
      document.getElementById("s-" + d.v).textContent = "Agora é a vez de " + p.nome + "!";
    },
    tiraresp(d) {
      tirarResp(d.v);
    },
    meta(d) {
      const s = P().s[passo - 1], x = s.itens.filter(Boolean)[d.n];
      guardarResp(uid(), { k: d.v + "_meta", p: quemSou, x });
    },
    zera(d) {
      delete G[d.v];
      exibir2();
    },
    opcao(d) {
      const s = P().s[passo - 1], g = G[d.s], it = s.itens.filter((x) => x.p && x.a);
      g.r = +d.n;
      if (quemSou) guardarResp(`${d.s}_${g.n}_${quemSou}`, { q: d.s, p: quemSou, ok: g.o[g.n][g.r] === it[g.n].a });
      exibir2();
    },
    proxq(d) {
      const g = G[d.v];
      g.n++;
      g.r = null;
      exibir2();
    },
    denovo(d) {
      G[d.v].r = null;
      exibir2();
    },
    dica(d) {
      G[d.v].n++;
      exibir2();
    },
    revela(d) {
      G[d.v].r = 1;
      exibir2();
    },
    par(d) {
      const g = G[d.s], i = +d.n, it = P().s[passo - 1].itens.filter((x) => x.a && x.b);
      if (g.sel && g.sel[0] !== d.l) {
        const [a, b] = d.l === "a" ? [i, g.sel[1]] : [g.sel[1], i];
        if (a === b || it[a].b === it[b].b) {
          g.ok.push(a);
          if (a !== b) g.b = g.b.map((x) => x === a ? b : x === b ? a : x);
        } else toast2("Ainda não. Tentem de novo!");
        g.sel = null;
      } else g.sel = [d.l, i];
      exibir2();
    },
    ord(d) {
      const g = G[d.v];
      if (+d.n === g.n) {
        g.n++;
        exibir2();
      } else toast2("Algo aconteceu antes disso. Tentem outra!");
    },
    papeis(d) {
      const it = P().s[passo - 1].itens.filter(Boolean);
      let l = [];
      it.forEach((_, i) => {
        if (!l.length) l = mix(familia.pessoas);
        guardarResp(`${d.v}_papel_${i}`, { papel: 1, p: l.pop().id });
      });
    },
    cron(d, b) {
      const g = G[d.v];
      if (relogio) {
        pararCron2();
        b.textContent = "Iniciar";
        return;
      }
      if (!g.t) return;
      b.textContent = "Pausar";
      const fimT = Date.now() + g.t * 1e3;
      relogio = setInterval(() => {
        g.t = Math.max(0, Math.round((fimT - Date.now()) / 1e3));
        const r = $("#rel");
        if (r) r.textContent = g.t ? mmss(g.t) : "Tempo!";
        if (g.t !== g.v) {
          g.v = g.t;
          espelhar2();
        }
        if (!g.t) {
          pararCron2();
          const c = $("[data-a=cron]");
          if (c) c.textContent = "Iniciar";
        }
      }, 250);
    },
    zeracron(d) {
      pararCron2();
      G[d.v].t = (+P().s[passo - 1].cron || 0) * 60;
      exibir2();
    }
  };
  document.addEventListener("click", (e) => {
    var _a2;
    const b = e.target.closest("[data-a]");
    if (b && !b.disabled) (_a2 = A[b.dataset.a]) == null ? void 0 : _a2.call(A, b.dataset, b);
  });
  document.addEventListener("input", (e) => {
    const t = e.target, d = t.dataset;
    if (t.id === "busca") {
      quantas = 24;
      return ideias2();
    }
    if (t.id === "tema") {
      temaF = t.value;
      quantas = 24;
      return ideias2();
    }
    if (t.id === "bmat") {
      buscaMat = t.value;
      const h = document.createElement("div");
      h.innerHTML = painel2();
      $("#rmat").replaceWith(h.querySelector("#rmat"));
      return;
    }
    if (d.d) {
      D[d.d] = t.value;
      return;
    }
    if (d.p) {
      P()[d.p] = t.value;
      return salvar2(rota.id);
    }
    if (d.k && d.tipo) {
      const s = P().s[d.i];
      if (d.tipo === "linha") s.itens[d.n][d.c] = t.value;
      else s[d.k] = d.tipo === "lines" ? t.value.split("\n") : d.tipo === "number" ? Math.max(0, +t.value || 0) : t.value;
      if (d.k === "tit") t.closest(".et").querySelector(".abre b").textContent = t.value;
      if (d.k === "min") $("#tot").textContent = `${P().s.length} etapas, ${total(P())} min`;
      salvar2(rota.id);
    }
  });
  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.classList.contains("arq")) enviar(t);
    if (t.id === "traz" && t.files[0]) {
      importar(t.files[0]);
      t.value = "";
    }
    if (t.dataset.ck) {
      G[t.dataset.ck].c[t.dataset.n] = t.checked;
      espelhar2();
    }
    if (t.dataset.papel) t.value ? guardarResp(t.dataset.papel, { papel: 1, p: t.value }) : tirarResp(t.dataset.papel);
  });
  document.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target;
    if (f.id === "fpes") {
      if (addPessoa2($("#npes").value)) $("#npes").value = "";
      return;
    }
    if (f.id === "fvez") {
      const p = addPessoa2($("#nvez").value);
      if (p) {
        quemSou = p.id;
        ls.set("eu", p.id);
        vez2();
        pintarResp2();
      }
      return;
    }
    const k = f.dataset.form, i = f.querySelector("input"), x = i.value.trim();
    if (!x) return;
    i.value = "";
    D[k] = "";
    if (!await guardarResp(uid(), { k, p: quemSou, x })) {
      D[k] = x;
      if (i.isConnected) i.value = x;
    }
  });
  addEventListener("keydown", (e) => {
    if (rota.v !== "exibir" || /INPUT|TEXTAREA|SELECT|VIDEO/.test(e.target.tagName) || !P()) return;
    if (e.key === "ArrowRight" && passo <= P().s.length) vai2(passo + 1);
    if (e.key === "ArrowLeft" && passo) vai2(passo - 1);
  });
  const comecar = (d) => {
    ((d == null ? void 0 : d.sujos) || []).forEach((p) => {
      projetos.set(p.id, p);
      salvar2(p.id);
    });
    $("#tema").innerHTML = '<option value="">Todos os temas</option>' + [...new Set(PRONTAS.map((p) => p.tema))].sort((a, b) => a.localeCompare(b, "pt")).map((x) => `<option>${esc(x)}</option>`).join("");
    ideias2();
    roteiros2();
    if (ESTUDO) {
      $("#casa").hidden = true;
      $("#exibir").hidden = false;
      $("#exibir").innerHTML = falta();
    } else tudo2();
    if ((d == null ? void 0 : d.rota) === location.hash) {
      passo = d.passo || 0;
      D = d.D || {};
      G = d.G || {};
      abertas = new Set(d.abertas);
      juntos = !!d.juntos;
      tv = !!d.tv;
      mostrar2();
    }
    conectar();
  };
  const hot = (_b = window.claude) == null ? void 0 : _b.hot;
  (_c = hot == null ? void 0 : hot.snapshot) == null ? void 0 : _c.call(hot, () => ({ rota: location.hash, passo, D, G, juntos, tv, abertas: [...abertas], sujos: [...sujos].map((i) => projetos.get(i)).filter(Boolean) }));
  (hot == null ? void 0 : hot.ready) ? hot.ready(comecar) : comecar(hot == null ? void 0 : hot.data);
}
