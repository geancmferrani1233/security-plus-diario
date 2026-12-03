"use strict";
// Aba Laboratórios: roteiros práticos (LABS) + simulações que rodam no navegador (SIMS).
// Usa as globais do index.html e do features.js: app, $, S, save, esc, shuffle, tabsHtml, topBar, rollDay, touchStreak.

const LAB_COL = ["", "#1cb0f6", "#ff4b4b", "#ce82ff", "#58cc02", "#ffc800"];
function labState() { S.labs = S.labs || {}; return S.labs; }
function labPct(l) { const st = labState()[l.id]; return st ? Math.round((st.s || []).filter(Boolean).length / l.steps.length * 100) : 0; }
function labXp(n) { rollDay(); S.xp += n; S.todayXp += n; touchStreak(); save(); }

// ---------- tela inicial ----------
function labs() {
  const st = labState();
  const done = LABS.filter(l => (st[l.id] || {}).done).length, simDone = SIMS.filter(s => (st["sim_" + s.id] || {}).done).length;
  let h = topBar("🧪 Laboratórios") + `<div class="wrap">${tabsHtml("labs")}
    <div class="panel"><b>Pratique, não só leia.</b><div style="color:var(--mute);font-size:13px;margin-top:4px">A prova tem questões de simulação (PBQ) e a CompTIA recomenda prática com máquinas virtuais, captura de pacotes, scanners e logs. Faça os laboratórios apenas em ambientes seus (VM, rede própria).</div>
    <div class="bar" style="margin:10px 0 4px"><i style="width:${Math.round((done + simDone) / (LABS.length + SIMS.length) * 100)}%"></i></div>
    <small style="color:var(--mute)">${done}/${LABS.length} laboratórios · ${simDone}/${SIMS.length} simulações concluídos</small></div>
    <h2 class="lab-h">🖱️ Simulações no navegador <small>(sem instalar nada)</small></h2>`;
  SIMS.forEach(s => {
    const ok = (st["sim_" + s.id] || {}).done;
    h += `<button class="lab-card" onclick="simOpen('${s.id}')"><span class="lab-ico">${s.i}</span><span class="lab-tx"><b>${esc(s.t)}</b><small>${esc(s.o)} · ${esc(s.d)}</small></span><span class="lab-st">${ok ? "✅" : "▶"}</span></button>`;
  });
  h += `<h2 class="lab-h">🖥️ Laboratórios práticos <small>(VM Linux, Wireshark, OpenSSL…)</small></h2>`;
  LABS.forEach(l => {
    const p = labPct(l), ok = (st[l.id] || {}).done;
    h += `<button class="lab-card" style="border-left-color:${LAB_COL[l.d]}" onclick="labOpen('${l.id}')"><span class="lab-tx"><b>${esc(l.t)}</b><small>Objetivo ${esc(l.o)} · ${l.min} min · ${esc(l.tools)}</small>
      <span class="bar" style="height:6px;margin-top:6px"><i style="width:${p}%"></i></span></span><span class="lab-st">${ok ? "✅" : p + "%"}</span></button>`;
  });
  h += `<p style="text-align:center;color:var(--mute);font-size:12px;margin:30px 0">Os roteiros foram escritos de forma independente, com base nos objetivos oficiais SY0-701 v7.0 (lista de hardware e software sugerida pela CompTIA) e em ideias de laboratórios de materiais abertos.</p></div>`;
  app.innerHTML = h;
}

// ---------- roteiro de um laboratório ----------
function labOpen(id) {
  const l = LABS.find(x => x.id === id), st = labState(); st[id] = st[id] || { s: [], done: false };
  const r = st[id];
  let h = topBar("🧪 " + l.t) + `<div class="wrap"><button class="btn gray" onclick="labs()" style="margin-bottom:12px">← Laboratórios</button>
    <div class="panel"><span class="tag">Objetivo ${esc(l.o)} · ${esc(DOMAINS[l.d - 1].name || "")}</span>
    <div><b>Meta:</b> ${esc(l.goal)}</div>
    <div style="color:var(--mute);font-size:13px;margin-top:6px">⏱ ${l.min} min · 🧰 ${esc(l.tools)}</div>
    <div class="lab-warn">⚠️ Faça somente em máquina virtual ou rede sua. Nunca teste em sistemas de terceiros.</div></div>`;
  l.steps.forEach((s, i) => {
    const on = !!r.s[i];
    h += `<div class="lab-step ${on ? "on" : ""}"><label><input type="checkbox" ${on ? "checked" : ""} onchange="labToggle('${id}',${i})"><span><b>${i + 1}.</b> ${esc(s.s)}</span></label>`;
    if (s.c) h += `<pre class="lab-cmd">${esc(s.c)}</pre><button class="lab-copy" onclick="labCopy('${id}',${i},this)">Copiar</button>`;
    h += `</div>`;
  });
  h += `<div class="panel"><b>👀 O que observar</b><ul>${l.see.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    <b>🎯 O que cai na prova</b><ul>${l.exam.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
    <button class="btn" id="lfin" onclick="labFinish('${id}')">${r.done ? "Concluído ✅" : "Marcar como concluído (+30 XP)"}</button></div>`;
  app.innerHTML = h;
}
function labToggle(id, i) {
  const r = labState()[id]; r.s[i] = !r.s[i]; save();
  const l = LABS.find(x => x.id === id);
  document.querySelectorAll(".lab-step")[i].classList.toggle("on", !!r.s[i]);
}
function labCopy(id, i, btn) {
  const t = LABS.find(x => x.id === id).steps[i].c;
  try { navigator.clipboard.writeText(t).then(() => { btn.textContent = "Copiado ✓"; setTimeout(() => btn.textContent = "Copiar", 1500); }); }
  catch (e) { btn.textContent = "Selecione e copie"; }
}
function labFinish(id) {
  const l = LABS.find(x => x.id === id), r = labState()[id];
  if (r.done) { labs(); return; }
  if (r.s.filter(Boolean).length < l.steps.length) { $("#lfin").textContent = "Marque todos os passos primeiro"; return; }
  r.done = true; labXp(30); labs();
}

// ---------- simulações ----------
function simDone(id, xp) { const st = labState(), k = "sim_" + id; if (!(st[k] || {}).done) { st[k] = { done: true }; labXp(xp || 10); } }
function simShell(title, body) {
  app.innerHTML = topBar("🖱️ " + title) + `<div class="wrap"><button class="btn gray" onclick="labs()" style="margin-bottom:12px">← Laboratórios</button>${body}</div>`;
}
function simOpen(id) { window["sim_" + id](); }

// SHA-256 em JS puro (funciona também fora de HTTPS)
function sha256(msg) {
  const b = new TextEncoder().encode(msg), K = [], H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const rr = (x, n) => (x >>> n) | (x << (32 - n));
  for (let n = 2, c = 0; c < 64; n++) { let p = true; for (let d = 2; d * d <= n; d++) if (n % d === 0) { p = false; break; } if (p) { K.push((Math.cbrt(n) % 1 * 4294967296) | 0); c++; } }
  const l = b.length, pad = new Uint8Array(((l + 9 + 63) >> 6) << 6); pad.set(b); pad[l] = 0x80;
  const dv = new DataView(pad.buffer); dv.setUint32(pad.length - 4, l * 8 >>> 0); dv.setUint32(pad.length - 8, Math.floor(l * 8 / 4294967296));
  for (let o = 0; o < pad.length; o += 64) {
    const w = new Array(64); for (let i = 0; i < 16; i++) w[i] = dv.getUint32(o + i * 4);
    for (let i = 16; i < 64; i++) { const s0 = rr(w[i - 15], 7) ^ rr(w[i - 15], 18) ^ (w[i - 15] >>> 3), s1 = rr(w[i - 2], 17) ^ rr(w[i - 2], 19) ^ (w[i - 2] >>> 10); w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0; }
    let [a, bb, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rr(e, 6) ^ rr(e, 11) ^ rr(e, 25), ch = (e & f) ^ (~e & g), t1 = (h + S1 + ch + K[i] + w[i]) | 0;
      const S0 = rr(a, 2) ^ rr(a, 13) ^ rr(a, 22), mj = (a & bb) ^ (a & c) ^ (bb & c), t2 = (S0 + mj) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = bb; bb = a; a = (t1 + t2) | 0;
    }
    [a, bb, c, d, e, f, g, h].forEach((v, i) => H[i] = (H[i] + v) | 0);
  }
  return H.map(v => (v >>> 0).toString(16).padStart(8, "0")).join("");
}

// ---- 1. Hash e efeito avalanche ----
function sim_hash() {
  simShell("Hash e salt", `<div class="panel"><b>Digite um texto</b> e veja o SHA-256. Mude uma letra e compare.
    <input class="mm-search" id="h1" value="transferir R$ 100 para Ana" style="margin-top:8px"><input class="mm-search" id="h2" value="transferir R$ 900 para Ana">
    <div class="sim-mono" id="ho"></div></div>
    <div class="panel"><b>Efeito do salt:</b> mesma senha, salts diferentes.
    <input class="mm-search" id="hp" value="senha123" style="margin-top:8px"><div class="sim-mono" id="hs"></div></div>
    <div class="panel" id="hn" style="color:var(--mute);font-size:13px"></div>`);
  const upd = () => {
    const a = sha256($("#h1").value), b = sha256($("#h2").value); let diff = 0;
    for (let i = 0; i < 64; i++) { const x = parseInt(a[i], 16) ^ parseInt(b[i], 16); diff += (x & 1) + ((x >> 1) & 1) + ((x >> 2) & 1) + ((x >> 3) & 1); }
    $("#ho").innerHTML = `A: ${a}<br>B: ${b}<br><b style="color:var(--gold)">${diff} de 256 bits diferentes${a === b ? " (textos iguais)" : ""}</b>`;
    const p = $("#hp").value; $("#hs").innerHTML = `sem salt: ${sha256(p)}<br>salt "k9X2": ${sha256("k9X2" + p)}<br>salt "Qw7z": ${sha256("Qw7z" + p)}`;
    $("#hn").innerHTML = `Um hash prova <b>integridade</b>: qualquer mudança altera quase metade dos bits. O <b>salt</b> faz senhas iguais terem hashes diferentes e torna inútil uma rainbow table. Hash não é criptografia (não tem volta).`;
  };
  ["#h1", "#h2", "#hp"].forEach(s => $(s).oninput = upd); upd(); simDone("hash");
}

// ---- 2. Calculadora de risco ----
function sim_risk() {
  const g = { av: [20000, 50000, 120000, 300000, 1000000][Math.floor(Math.random() * 5)], ef: [10, 20, 25, 40, 50][Math.floor(Math.random() * 5)], aro: [0.1, 0.25, 0.5, 1, 2][Math.floor(Math.random() * 5)] };
  g.sle = g.av * g.ef / 100; g.ale = g.sle * g.aro;
  simShell("Calculadora de risco", `<div class="panel"><span class="tag">Cenário</span><div>Um servidor vale <b>R$ ${g.av.toLocaleString("pt-BR")}</b> (AV). Um incidente destrói <b>${g.ef}%</b> do valor (EF) e deve ocorrer <b>${g.aro}x por ano</b> (ARO).</div>
    <label class="sim-l">SLE (perda por evento) = AV × EF <input class="mm-search" id="r1" inputmode="decimal" placeholder="R$"></label>
    <label class="sim-l">ALE (perda anual) = SLE × ARO <input class="mm-search" id="r2" inputmode="decimal" placeholder="R$"></label>
    <div class="row"><button class="btn" onclick="simRiskCheck()">Verificar</button><button class="btn gray" onclick="sim_risk()">Outro cenário</button></div><div id="rr" style="margin-top:12px"></div></div>
    <div class="panel"><b>E agora?</b> Compare o ALE com o custo anual do controle. Se o controle custa menos que a perda evitada, ele se justifica. Estratégias: mitigar, transferir (seguro), evitar ou aceitar.</div>`);
  window._risk = g;
}
function simRiskCheck() {
  const g = window._risk, n = id => parseFloat(($(id).value || "").replace(/\./g, "").replace(",", "."));
  const a = n("#r1"), b = n("#r2"), ok1 = Math.abs(a - g.sle) < 0.5, ok2 = Math.abs(b - g.ale) < 0.5;
  $("#rr").innerHTML = `<div class="foot ${ok1 && ok2 ? "ok" : "bad"}" style="position:static"><b>${ok1 && ok2 ? "Correto!" : "Confira:"}</b> SLE = ${g.av} × ${g.ef}% = R$ ${g.sle.toLocaleString("pt-BR")} · ALE = ${g.sle} × ${g.aro} = R$ ${g.ale.toLocaleString("pt-BR")}</div>`;
  if (ok1 && ok2) simDone("risk");
}

// ---- 3. Regras de firewall ----
function sim_fw() {
  window._fw = [
    ["Internet → servidor web (DMZ) na porta 443/TCP", "Permitir", "Serviço público em HTTPS."],
    ["Internet → servidor web (DMZ) na porta 22/TCP", "Negar", "SSH não deve ficar exposto à internet."],
    ["PC do administrador (rede de gestão) → servidor web na porta 22/TCP", "Permitir", "Administração só a partir da rede de gestão."],
    ["Servidor web → banco de dados (rede interna) na porta 3306/TCP", "Permitir", "A aplicação precisa consultar o banco."],
    ["Internet → banco de dados na porta 3306/TCP", "Negar", "O banco nunca deve ser acessível pela internet."],
    ["Rede de convidados (Wi-Fi) → rede interna, qualquer porta", "Negar", "Segmentação: convidados não acessam a rede interna."],
    ["Qualquer origem → qualquer destino, qualquer porta (regra final)", "Negar", "Negar por padrão (deny all) fecha tudo o que não foi permitido explicitamente."],
    ["Servidor web → servidor de atualizações na porta 443/TCP", "Permitir", "Patching exige saída controlada em HTTPS."] ];
  simShell("Regras de firewall", `<div class="panel"><b>Desafio:</b> Defina a ação para cada fluxo seguindo o princípio do menor privilégio.<div style="margin-top:8px">${window._fw.map((r, i) => `<div class="sim-row"><span>${i + 1}. ${esc(r[0])}</span><select id="fw${i}"><option value="">—</option><option>Permitir</option><option>Negar</option></select></div>`).join("")}</div>
    <button class="btn" onclick="simFwCheck()" style="margin-top:12px">Verificar</button><div id="fwo" style="margin-top:12px"></div></div>`);
}
function simFwCheck() {
  let ok = 0, h = "";
  window._fw.forEach((r, i) => { const v = $("#fw" + i).value, c = v === r[1]; if (c) ok++; h += `<div style="color:${c ? "var(--green)" : "var(--red)"}">${c ? "✔" : "✘"} ${i + 1}. ${esc(r[1])} — ${esc(r[2])}</div>`; });
  $("#fwo").innerHTML = `<b>${ok}/${window._fw.length}</b>${h}`; if (ok === window._fw.length) simDone("fw");
}

// ---- 4. Análise de logs ----
function sim_log() {
  const cenarios = [
    { l: ["Dec 03 09:12:01 srv sshd[812]: Accepted publickey for ana from 198.51.100.7 port 51122", "Dec 03 09:15:44 srv sshd[901]: Failed password for root from 203.0.113.50 port 40012", "Dec 03 09:15:46 srv sshd[901]: Failed password for root from 203.0.113.50 port 40013", "Dec 03 09:15:48 srv sshd[901]: Failed password for admin from 203.0.113.50 port 40014", "Dec 03 09:15:50 srv sshd[901]: Failed password for oracle from 203.0.113.50 port 40015", "Dec 03 09:15:52 srv sshd[901]: Failed password for test from 203.0.113.50 port 40016", "Dec 03 09:20:10 srv sudo: ana : TTY=pts/0 ; COMMAND=/usr/bin/apt update", "Dec 03 09:31:02 srv sshd[955]: Accepted password for ana from 198.51.100.7 port 51190"],
      bad: [1, 2, 3, 4, 5], tipo: "Força bruta contra o SSH (várias contas, mesma origem)", ops: ["Força bruta contra o SSH (várias contas, mesma origem)", "SQL injection", "Phishing", "DDoS volumétrico"] },
    { l: ["203.0.113.9 - - [03/Dec 10:01:11] \"GET /produtos?id=12 HTTP/1.1\" 200 5123", "198.51.100.4 - - [03/Dec 10:01:20] \"GET /index.html HTTP/1.1\" 200 2210", "203.0.113.9 - - [03/Dec 10:02:03] \"GET /produtos?id=12' OR '1'='1 HTTP/1.1\" 500 311", "203.0.113.9 - - [03/Dec 10:02:15] \"GET /produtos?id=12 UNION SELECT usuario,senha FROM contas-- HTTP/1.1\" 200 4840", "198.51.100.4 - - [03/Dec 10:03:00] \"GET /contato HTTP/1.1\" 200 1800", "203.0.113.9 - - [03/Dec 10:03:42] \"GET /produtos?id=12; DROP TABLE contas-- HTTP/1.1\" 500 290"],
      bad: [2, 3, 5], tipo: "SQL injection", ops: ["Força bruta contra o SSH (várias contas, mesma origem)", "SQL injection", "Directory traversal", "Ransomware"] } ];
  const c = cenarios[Math.floor(Math.random() * cenarios.length)]; window._log = c;
  simShell("Análise de logs", `<div class="panel"><b>Marque as linhas suspeitas</b> e escolha o tipo de ataque.<div class="sim-logs">${c.l.map((x, i) => `<label class="sim-log"><input type="checkbox" id="lg${i}"><code>${esc(x)}</code></label>`).join("")}</div>
    <label class="sim-l">Que ataque é este?<select id="lgt" style="width:100%;margin-top:6px;padding:10px;background:var(--card);color:var(--text);border:2px solid var(--line);border-radius:10px"><option value="">—</option>${shuffle(c.ops.slice()).map(o => `<option>${esc(o)}</option>`).join("")}</select></label>
    <div class="row"><button class="btn" onclick="simLogCheck()">Verificar</button><button class="btn gray" onclick="sim_log()">Outro log</button></div><div id="lgo" style="margin-top:12px"></div></div>`);
}
function simLogCheck() {
  const c = window._log; let ok = true, miss = [];
  c.l.forEach((x, i) => { const on = $("#lg" + i).checked, bad = c.bad.includes(i); if (on !== bad) { ok = false; miss.push(i + 1); } });
  const tipoOk = $("#lgt").value === c.tipo;
  $("#lgo").innerHTML = `<div class="foot ${ok && tipoOk ? "ok" : "bad"}" style="position:static"><b>${ok && tipoOk ? "Perfeito!" : "Revise"}</b> ${ok ? "Linhas corretas." : "Linhas para revisar: " + miss.join(", ") + "."} ${tipoOk ? "" : "Resposta: " + esc(c.tipo) + "."}</div>`;
  if (ok && tipoOk) simDone("log");
}

// ---- 5. Portas e protocolos ----
function sim_port() {
  const pool = [["22", "SSH"], ["23", "Telnet"], ["25", "SMTP"], ["53", "DNS"], ["80", "HTTP"], ["110", "POP3"], ["143", "IMAP"], ["161", "SNMP"], ["389", "LDAP"], ["443", "HTTPS"], ["445", "SMB"], ["3389", "RDP"], ["123", "NTP"], ["514", "Syslog"], ["1812", "RADIUS"], ["21", "FTP"]];
  const q = shuffle(pool.slice()).slice(0, 8), opts = shuffle(q.map(x => x[1])); window._port = q;
  simShell("Portas e protocolos", `<div class="panel"><b>Associe cada porta ao protocolo.</b><div style="margin-top:8px">${q.map((x, i) => `<div class="sim-row"><span><b>${x[0]}</b></span><select id="pt${i}"><option value="">—</option>${opts.map(o => `<option>${o}</option>`).join("")}</select></div>`).join("")}</div>
    <div class="row" style="margin-top:12px"><button class="btn" onclick="simPortCheck()">Verificar</button><button class="btn gray" onclick="sim_port()">Outras portas</button></div><div id="pto" style="margin-top:12px"></div></div>`);
}
function simPortCheck() {
  let ok = 0, h = ""; window._port.forEach((x, i) => { const c = $("#pt" + i).value === x[1]; if (c) ok++; h += `<span style="color:${c ? "var(--green)" : "var(--red)"};margin-right:10px">${x[0]}=${x[1]}</span>`; });
  $("#pto").innerHTML = `<b>${ok}/8</b><div>${h}</div>`; if (ok === 8) simDone("port");
}

// ---- 6. Phishing ----
function sim_phish() {
  const parts = [
    ["De: suporte@banco-seguro.co-clientes.xyz", 1, "Domínio do remetente não é o oficial do banco (typosquatting/impersonação)."],
    ["Assunto: URGENTE! Sua conta será bloqueada em 2 horas", 1, "Urgência e ameaça são marcas de engenharia social."],
    ["Prezado cliente,", 1, "Saudação genérica: o banco usaria seu nome."],
    ["Detectamos acesso suspeito. Para evitar o bloqueio, confirme sua senha e o código do cartão.", 1, "Nenhum banco legítimo pede senha por e-mail."],
    ["Clique aqui: http://banco-seguro.verificacao-login.top/entrar (o texto do link mostra www.banco.com.br)", 1, "O link real é diferente do texto exibido."],
    ["Anexo: atualizacao_cadastro.pdf.exe", 1, "Extensão dupla: é um executável disfarçado."],
    ["Se tiver dúvidas, ligue para o número impresso no verso do seu cartão.", 0, "Esta é uma orientação segura: usar um canal independente."],
    ["Atenciosamente, Equipe de Segurança", 0, "Assinatura comum; sozinha não indica nada." ] ];
  window._ph = parts;
  simShell("Reconheça o phishing", `<div class="panel"><b>Toque nas partes suspeitas</b> deste e-mail (marque todas).<div style="margin-top:10px">${parts.map((p, i) => `<label class="sim-log"><input type="checkbox" id="ph${i}"><span>${esc(p[0])}</span></label>`).join("")}</div>
    <button class="btn" onclick="simPhCheck()" style="margin-top:12px">Verificar</button><div id="pho" style="margin-top:12px"></div></div>
    <div class="panel"><b>Se receber algo assim:</b> não clique, não abra o anexo, reporte ao time de segurança e confirme por outro canal (campanhas de phishing simulado treinam exatamente isso).</div>`);
}
function simPhCheck() {
  let ok = 0, h = ""; window._ph.forEach((p, i) => { const on = $("#ph" + i).checked, c = on === !!p[1]; if (c) ok++; h += `<div style="color:${c ? "var(--green)" : "var(--red)"}">${c ? "✔" : "✘"} ${esc(p[2])}</div>`; });
  $("#pho").innerHTML = `<b>${ok}/${window._ph.length}</b>${h}`; if (ok === window._ph.length) simDone("phish");
}

// ---- 7. Força da senha ----
function sim_pwd() {
  simShell("Força de senha e entropia", `<div class="panel"><b>Digite uma senha de teste</b> (nada é enviado nem salvo). Não use senhas reais.
    <input class="mm-search" id="pw" placeholder="ex.: Verao2024!" autocomplete="off" style="margin-top:8px"><div id="pwo" class="sim-mono"></div></div>
    <div class="panel" style="font-size:13px;color:var(--mute)">Estimativa para um ataque offline rápido (10 bilhões de tentativas por segundo contra um hash fraco). Senhas previsíveis (palavras, datas, sequências) caem muito antes do que a matemática sugere. Tamanho vale mais que símbolos. Use um gerenciador de senhas e MFA.</div>`);
  const common = ["123456", "password", "qwerty", "senha", "senha123", "admin", "123456789", "abc123", "iloveyou", "letmein", "111111", "12345678"];
  const fmt = s => s < 1 ? "instantâneo" : s < 60 ? Math.round(s) + " segundos" : s < 3600 ? Math.round(s / 60) + " minutos" : s < 86400 ? Math.round(s / 3600) + " horas" : s < 31557600 ? Math.round(s / 86400) + " dias" : s < 31557600e3 ? Math.round(s / 31557600) + " anos" : "milhares de anos ou mais";
  $("#pw").oninput = () => {
    const p = $("#pw").value; if (!p) { $("#pwo").textContent = ""; return; }
    let cs = 0; if (/[a-z]/.test(p)) cs += 26; if (/[A-Z]/.test(p)) cs += 26; if (/\d/.test(p)) cs += 10; if (/[^A-Za-z0-9]/.test(p)) cs += 32;
    const bits = p.length * Math.log2(cs), t = Math.pow(2, bits - 1) / 1e10, isCommon = common.includes(p.toLowerCase());
    $("#pwo").innerHTML = `Tamanho: ${p.length} · Alfabeto: ${cs} · Entropia: <b>${bits.toFixed(0)} bits</b><br>Tempo médio de quebra: <b>${isCommon ? "instantâneo (senha comum)" : fmt(t)}</b>${isCommon ? "<br><span style='color:var(--red)'>Está nas listas de senhas mais usadas.</span>" : ""}`;
    if (p.length >= 16 && !isCommon) simDone("pwd");
  };
}

const SIMS = [
  { id: "hash", i: "🔐", t: "Hash, integridade e salt", o: "1.4", d: "interativo" },
  { id: "risk", i: "🧮", t: "Calculadora de risco (SLE, ALE, ARO)", o: "5.2", d: "cenários aleatórios" },
  { id: "fw", i: "🧱", t: "Regras de firewall (menor privilégio)", o: "3.2", d: "PBQ" },
  { id: "log", i: "📜", t: "Análise de logs: ache o ataque", o: "4.9 · 2.4", d: "PBQ" },
  { id: "port", i: "🔌", t: "Portas e protocolos", o: "3.2 · 4.5", d: "associação" },
  { id: "phish", i: "🎣", t: "Reconheça o phishing", o: "2.2 · 5.6", d: "PBQ" },
  { id: "pwd", i: "🔑", t: "Força de senha e entropia", o: "4.6", d: "interativo" },
];
