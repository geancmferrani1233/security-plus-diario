"use strict";
// Quiz Packt: perguntas baseadas no quiz do repositório PacktPublishing/TOTAL-CompTIA-Security-Cert-SY0-701- (licença MIT, © 2023 Packt).
// Traduzidas e adaptadas para PT-BR. Foram descartadas as perguntas ambíguas ou fora dos objetivos oficiais SY0-701 v7.0.
// Formato: [domínio, pergunta, correta, [3 erradas], explicação, objetivo]
const PACKT_Q = [
[1,"Você está revisando os logs de um servidor web após uma violação. A revisão de logs corresponde a qual tipo de controle?","Detectivo",["Preventivo","Compensatório","Técnico"],"Revisar logs permite detectar atividade anômala. (Técnico é uma categoria; detectivo é o tipo funcional.)","1.1"],
[5,"Após analisar o risco de trabalhar com uma organização externa, você fecha o contrato depois de exigir controles de segurança dela. Que tratamento de risco é esse?","Mitigação",["Aceitação","Transferência","Evasão (evitar)"],"Mitigar é aplicar controles para reduzir a probabilidade ou o impacto do risco.","5.2"],
[5,"Como se calcula a SLE (perda por evento)?","Valor do ativo (AV) × fator de exposição (EF)",["ARO × EF","ARO × AV","EF × gravidade do risco"],"SLE = AV × EF. A ALE é SLE × ARO.","5.2"],
[5,"Como se calcula a ALE (perda anual esperada)?","SLE × ARO",["ARO × EF","AV × EF","ARO × AV"],"A ALE multiplica a perda por evento pela taxa anual de ocorrência.","5.2"],
[5,"Qual tipo de avaliação de risco se baseia em opiniões subjetivas sobre probabilidade e gravidade do impacto?","Qualitativa",["Quantitativa","Registro de riscos","Mapa de calor sozinho"],"A qualitativa classifica riscos por níveis (alto, médio, baixo). A quantitativa usa valores monetários.","5.2"],
[1,"Qual técnica aumenta a segurança dos hashes de senhas?","Salting",["Aumentar só o tamanho da senha","Fixação de chave (key pinning)","MFA"],"O salt adiciona dados aleatórios antes do hash, dificultando rainbow tables e quebra em massa.","1.4"],
[2,"Qual dispositivo (ou software) registra tudo o que o usuário digita?","Keylogger",["Cartão de acesso comum (CAC)","Ransomware","Módulo de segurança de hardware (HSM)"],"Keyloggers existem em hardware e em software e podem ser lidos depois pelo atacante.","2.4"],
[1,"Qual item de segurança física ajuda a impedir que veículos sejam lançados contra prédios?","Bollard (pilar de proteção)",["Guardas de segurança","Vestíbulo de controle de acesso","Fechaduras"],"Bollards são pilares de concreto ou aço fixados ao solo.","1.2"],
[3,"Uma rede com equipamentos de pesquisa médica sensíveis não pode ter nenhum acesso externo. Qual técnica usar?","Air gap (isolamento físico)",["VLANs","Firewall de camada 4","Proxy reverso"],"No air gap não há conexão física nem sem fio com outras redes.","3.1"],
[4,"Qual mecanismo gera um código de uso único?","Senha de uso único (OTP)",["Autenticação multifator","Autenticação de fator único","Assinatura digital"],"OTP é enviada ou gerada por um canal separado (fora de banda) e vale uma vez (HOTP/TOTP).","4.6"],
[4,"Você configura autenticação SSH por chave pública em um servidor Linux. Onde a chave pública deve ficar?","No diretório home do usuário no servidor Linux (authorized_keys)",["No diretório home do usuário no computador Windows","Na raiz do servidor Linux","Na raiz do computador Windows"],"A chave pública vai para ~/.ssh/authorized_keys no servidor; a privada permanece com o usuário.","4.6"],
[4,"Arquivos marcados como 'PII-Financeiro' só podem ser acessados por funcionários em tempo integral do departamento Financeiro. Que modelo de controle de acesso é esse?","ABAC (baseado em atributos)",["RBAC","DAC","MAC"],"ABAC decide com atributos do usuário, do dispositivo e do recurso.","4.6"],
[3,"Que tipo de servidor de autenticação é usado com o padrão IEEE 802.1X?","RADIUS",["LDAP","Federação de identidade","Active Directory sozinho"],"O RADIUS centraliza as requisições do autenticador (switch/AP).","3.2"],
[3,"Como se chama o dispositivo do usuário final que tenta se conectar a uma rede 802.1X?","Suplicante",["Cliente RADIUS","Aplicante","Requisitante RADIUS"],"Suplicante = dispositivo cliente. O switch/AP é o autenticador (cliente RADIUS).","3.2"],
[4,"Uma aplicação web permite entrar com a conta Google. Qual termo descreve melhor esse cenário?","Federação de identidade",["Autenticação multifator","SAML apenas","LDAP"],"Um provedor de identidade (IdP) confiável autentica o usuário para outros serviços.","4.6"],
[3,"Qual destas configurações de Wi-Fi é a mais fraca?","WEP",["WPA3","Autenticação RADIUS","Desativar o DHCP"],"WEP é obsoleto e inseguro. Não deve ser usado.","4.1"],
[2,"Qual tipo de falha de segurança ainda não é conhecida pelo fabricante?","Zero-day",["Firmware","Negação de serviço","Aplicação"],"Zero-day é a vulnerabilidade sem correção, desconhecida pelo fornecedor.","2.3"],
[2,"Qual ataque a senhas tenta todas as combinações possíveis de letras, números e símbolos?","Força bruta",["Dicionário","Password spraying","Offline"],"Dicionário usa listas; spraying usa poucas senhas em muitas contas.","2.4"],
[2,"Ao comparar o tráfego, você nota muitas consultas DNS de clientes por registros TXT. O que isso pode indicar?","Dispositivos infectados tentando descobrir um servidor de comando e controle",["Consultas normais de resolução direta","Consultas normais de resolução reversa","Dispositivos tentando remover uma infecção"],"Clientes normais consultam registros A/AAAA. TXT em volume pode indicar C2 ou exfiltração por DNS.","2.4"],
[3,"Você precisa de uma solução que não só detecte, mas também interrompa atividade suspeita em curso. O que implementar?","IPS de rede (NIPS)",["Firewall de camada 4","Proxy reverso","IDS de rede (NIDS)"],"O IPS atua inline e bloqueia; o IDS apenas detecta e alerta.","3.2"],
[3,"Você quer que, se um disco falhar, um segundo disco já tenha todos os dados. Que nível de RAID configurar?","RAID 1",["RAID 0","RAID 5","RAID 6"],"RAID 1 espelha cada gravação em todos os discos do conjunto.","3.4"],
[1,"Você pede notebooks Windows 10 Enterprise e precisa proteger dados em repouso com criptografia vinculada ao próprio notebook. O que fazer?","Pedir notebooks com chip TPM e configurar o BitLocker",["Pedir notebooks com HSM e configurar o BitLocker","Pedir notebooks com HSM e configurar o EFS","Pedir notebooks com TPM e configurar só o EFS"],"O TPM guarda as chaves e atesta a integridade da inicialização; o BitLocker cifra o disco inteiro.","1.4"],
[1,"Qual tipo de criptografia usa uma única chave para cifrar e decifrar?","Simétrica",["Assimétrica","RSA","SHA-256"],"Simétrica: mesma chave, rápida. Assimétrica: par público/privado.","1.4"],
[1,"Você está decifrando uma mensagem recebida pela rede. Que chave será usada?","A sua chave privada",["A sua chave pública","A chave pública do remetente","A chave privada do remetente"],"Quem envia cifra com a chave pública do destinatário; só a chave privada dele decifra.","1.4"],
[1,"Você está verificando uma assinatura digital. Que chave será usada?","A chave pública do remetente",["A sua chave pública","A sua chave privada","A chave privada do remetente"],"O remetente assina com a chave privada; qualquer pessoa verifica com a pública dele.","1.4"],
[1,"Sua empresa tem vários sites públicos com o mesmo sufixo de domínio. Qual solução de PKI exige menos esforço administrativo?","Adquirir um certificado wildcard",["Gerar certificados autoassinados para cada site","Adquirir um certificado público para cada site","Adquirir um certificado de validação estendida para cada site"],"O certificado wildcard cobre os subdomínios de um domínio com um único certificado.","1.4"],
[3,"As portas TCP pertencem a qual camada do modelo OSI?","Camada 4 (transporte)",["Camada 2","Camada 3","Camada 7"],"Portas identificam serviços na camada de transporte.","3.2"],
[2,"Qual é a premissa do ARP poisoning?","Os dispositivos da rede passam a usar o endereço MAC do atacante para o gateway padrão",["Os dispositivos alteram o cache DNS para o MAC do atacante","Os dispositivos alteram o cache ARP para o IP do atacante","Os dispositivos alteram o cache DNS para o IP do atacante"],"O ARP liga IP a MAC. O atacante associa o seu MAC ao IP do roteador e intercepta o tráfego (on-path).","2.4"],
[3,"Qual mitigação pode impedir loops de comutação na rede?","Spanning Tree Protocol (STP)",["Desativar a autonegociação","Filtragem de MAC","Sensor de detecção de intrusão"],"O STP bloqueia caminhos redundantes. O BPDU Guard protege contra BPDUs indevidos.","3.2"],
[3,"Qual algoritmo de balanceamento envia cada requisição ao próximo servidor da lista?","Round robin",["Ponderado","Ativo/passivo","Menos conexões"],"Round robin gira entre os servidores em sequência.","3.4"],
[3,"Você precisa exigir autenticação e restrição de horário para clientes internos que acessam a internet e ocultar os IPs deles. O que implementar?","Servidor proxy direto (forward proxy)",["Proxy reverso","Tradução de endereços de porta (PAT)","Tradução de endereços de rede (NAT)"],"O forward proxy acessa a internet em nome dos clientes e aplica autenticação e políticas.","3.2"],
[3,"Qual recurso de Wi-Fi pareia dispositivos usando um PIN?","WPS",["WPA","WEP","TKIP"],"O WPS é vulnerável à força bruta do PIN e deve ser desativado.","4.1"],
[3,"Qual configuração EAP usa certificados PKI no cliente e no servidor?","EAP-TLS",["EAP-FAST","EAP-TTLS","PEAP"],"EAP-TLS faz autenticação mútua com certificados.","3.2"],
[3,"Ao conectar a um Wi-Fi público, aparece uma página que exige aceitar os termos de uso antes do acesso à internet. O que é isso?","Captive portal",["Proxy reverso","Tradução de endereços de porta","Autenticação RADIUS"],"O captive portal redireciona o cliente para uma página de aceite ou login.","3.2"],
[3,"Qual tipo de hipervisor roda como aplicativo dentro de um sistema operacional existente?","Tipo 2",["Tipo 1","Tipo A","Tipo B"],"Tipo 1 roda direto no hardware (bare metal); tipo 2 roda sobre um SO.","3.1"],
[3,"Qual nuvem pertence a uma única organização e é usada só por ela?","Privada",["Pública","Híbrida","Comunitária"],"Nuvem privada é dedicada a uma organização.","3.1"],
[3,"Em qual modelo de serviço em nuvem o cliente é responsável por aplicar patches nas máquinas virtuais?","IaaS",["SaaS","PaaS","SECaaS"],"No IaaS o provedor entrega infraestrutura; o SO e os patches são do cliente.","3.1"],
[3,"Qual solução se posiciona entre usuários e serviços de nuvem para aplicar as políticas de segurança da organização?","CASB",["CSP","SLA","IaaS"],"O Cloud Access Security Broker dá visibilidade e controle do uso da nuvem.","3.2"],
[3,"Qual interface especializada controla dispositivos industriais, como robôs de manufatura?","PLC (controlador lógico programável)",["SLA","HSM","IoT"],"PLCs são típicos de ICS/SCADA em indústria, energia e saneamento.","3.1"],
[2,"Como se chama instalar um aplicativo móvel diretamente, sem passar pela loja oficial?","Sideloading",["Geotagging","Geofencing","Jailbreaking"],"Jailbreaking remove as restrições do SO; sideloading instala apps fora da loja.","2.3"],
[3,"Como garantir que as respostas DNS sejam autênticas e não tenham sido adulteradas?","DNSSEC",["IPsec","PKI genérica","HTTPS"],"O DNSSEC assina digitalmente os registros da zona; o cliente valida a assinatura.","3.2"],
[4,"Qual protocolo TCP/IP é usado para configurar e coletar estatísticas de dispositivos de rede remotos?","SNMP",["DNSSEC","IPsec","HTTPS"],"O SNMP (use a v3) consulta dispositivos; traps são alertas enviados por eles.","4.4"],
[2,"Onde um ataque XSS é executado?","No navegador web do cliente",["No servidor web","No sistema operacional do cliente","No SO do servidor web"],"O script injetado na página roda no navegador de quem a visualiza.","2.3"],
[4,"Em uma aplicação com cookies, qual atributo impede que o JavaScript do cliente leia o cookie?","HttpOnly",["SameSite","Secure","Domain"],"HttpOnly reduz o roubo de cookies por XSS; Secure restringe ao HTTPS.","4.1"],
[5,"Qual documento os funcionários normalmente assinam na admissão para não divulgar dados sensíveis?","NDA (acordo de confidencialidade)",["ISA","MOU","MOA"],"O NDA obriga ao sigilo. Pen testers também o assinam antes do teste.","5.3"],
[4,"Qual tipo de plano trata eventos de segurança à medida que ocorrem?","Plano de resposta a incidentes (IRP)",["Plano de recuperação de desastres","Plano de continuidade de negócios","Plano de backup"],"O IRP orienta detecção, contenção, erradicação e recuperação.","4.8"],
[4,"Sua empresa decidiu automatizar a resposta a incidentes para reduzir o tempo de resposta. Que solução implementar?","SOAR",["SIEM","ICS","PLC"],"O SOAR executa playbooks que automatizam tarefas de resposta.","4.7"],
[5,"Seu departamento tolera perder no máximo 3 horas de dados, então os backups rodam a cada 3 horas. A qual termo isso se aplica?","RPO",["SLA","HSM","RTO"],"O RPO é a perda máxima de dados aceitável, medida em tempo. O RTO é o tempo para restaurar.","5.2"],
[1,"Qual item é uma consideração importante na gestão de mudanças?","Plano de reversão (backout)",["Atitude da empresa","Resultados de funcionários","Procedimentos operacionais apenas"],"Antes de mudar, defina como desfazer a mudança se algo der errado.","1.3"],
];
const PQ_ATTR = "Perguntas baseadas no quiz do repositório PacktPublishing/TOTAL-CompTIA-Security-Cert-SY0-701- (licença MIT, © 2023 Packt), traduzidas e adaptadas.";

function packtState() { S.packt = S.packt || { best: 0, runs: 0 }; return S.packt; }
function packtHome() {
  const st = packtState();
  app.innerHTML = topBar("👑 testeking") + `<div class="wrap">${tabsHtml("packt")}
    <div class="panel"><b>testeking: ${PACKT_Q.length} questões (fonte: quiz do curso TOTAL / Packt)</b>
      <div style="color:var(--mute);font-size:13px;margin:6px 0">Quiz público do curso TOTAL: CompTIA Security+ SY0-701, em PT-BR. Cada questão aponta o objetivo oficial da CompTIA. Perguntas ambíguas ou fora dos objetivos foram removidas.</div>
      <div style="font-size:13px">Melhor resultado: <b>${st.best}%</b> · Tentativas: <b>${st.runs}</b></div></div>
    <div class="row"><button class="btn" onclick="packtStart('treino')">Treino (feedback na hora)</button><button class="btn blue" onclick="packtStart('prova')">Prova (resultado no fim)</button></div>
    <p style="color:var(--mute);font-size:12px;margin-top:24px">${PQ_ATTR}</p></div>`;
}
function packtStart(mode) {
  window._pk = { mode, q: shuffle(PACKT_Q.map((q, i) => i)), i: 0, ans: [], opts: {} };
  packtShow();
}
function packtShow() {
  const P = window._pk;
  if (P.i >= P.q.length) { packtEnd(); return; }
  const r = PACKT_Q[P.q[P.i]], o = P.opts[P.i] || (P.opts[P.i] = shuffle([r[2], ...r[3]]));
  app.innerHTML = topBar("👑 testeking") + `<div class="wrap"><div class="bar" style="margin-bottom:12px"><i style="width:${P.i / P.q.length * 100}%"></i></div>
    <span class="tag">${DOMAINS[r[0] - 1].name} · Obj. ${r[5]} · ${P.i + 1}/${P.q.length}</span>
    <div class="q" style="font-size:18px;font-weight:700;margin:6px 0 14px">${esc(r[1])}</div>
    ${o.map((t, k) => `<button class="opt" id="po${k}" onclick="packtPick(${k})">${esc(t)}</button>`).join("")}<div id="pfoot"></div></div>`;
}
function packtPick(k) {
  const P = window._pk, r = PACKT_Q[P.q[P.i]], o = P.opts[P.i], ok = o[k] === r[2];
  P.ans[P.i] = ok;
  if (P.mode === "prova") { P.i++; packtShow(); return; }
  o.forEach((t, j) => { const b = $("#po" + j); b.disabled = true; if (t === r[2]) b.classList.add("ok"); else if (j === k) b.classList.add("bad"); });
  $("#pfoot").innerHTML = `<div class="foot ${ok ? "ok" : "bad"}" style="position:static;margin-top:14px"><b>${ok ? "Correto!" : "Resposta: " + esc(r[2])}</b><div>${esc(r[4])}</div>
    <button class="btn" onclick="window._pk.i++;packtShow()" style="margin-top:10px">Continuar</button></div>`;
}
function packtEnd() {
  const P = window._pk, n = P.q.length, ok = P.ans.filter(Boolean).length, pct = Math.round(ok / n * 100), st = packtState();
  st.runs++; st.best = Math.max(st.best, pct); labXp(Math.round(pct / 2));
  const miss = P.q.map((qi, i) => ({ r: PACKT_Q[qi], ok: P.ans[i] })).filter(x => !x.ok);
  app.innerHTML = topBar("👑 Resultado") + `<div class="wrap"><div class="panel" style="text-align:center"><div style="font-size:42px;font-weight:800;color:${pct >= 83 ? "var(--green)" : "var(--gold)"}">${pct}%</div>
    <div>${ok} de ${n} acertos · +${Math.round(pct / 2)} XP</div></div>
    ${miss.length ? `<h3>Revise (${miss.length})</h3>` + miss.map(x => `<div class="gl"><b>${esc(x.r[1])}</b><div class="gdef" style="color:var(--green)">✔ ${esc(x.r[2])}</div><div class="gdef">${esc(x.r[4])} (Obj. ${x.r[5]})</div></div>`).join("") : "<p>Gabarito perfeito!</p>"}
    <div class="row" style="margin-top:14px"><button class="btn" onclick="packtStart('${P.mode}')">Refazer</button><button class="btn gray" onclick="packtHome()">Voltar</button></div></div>`;
}
