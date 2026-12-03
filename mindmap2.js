// Tópicos adicionais do mapa mental (Study Guide completo da Packt + objetivos oficiais SY0-701), redação própria em PT-BR.
(function () {
  const add = (d, topics) => { const x = MAP.find(m => m.d === d); if (x) topics.forEach(t => { if (!x.topics.some(y => y.t === t.t)) x.topics.push(t); }); };
  add(2, [
    { t: "Malware e indicadores (IoC / IoA)", p: [
      "Vírus precisa de hospedeiro e ação do usuário; worm se propaga sozinho pela rede",
      "Trojan finge ser legítimo; RAT dá controle remoto; rootkit se esconde no sistema; keylogger registra teclas",
      "Ransomware cifra os dados e pede resgate; logic bomb dispara por condição; fileless roda só em memória",
      "IoC = evidência de que algo já aconteceu (hash, IP, domínio); IoA = comportamento que indica ataque em andamento",
      "Indicadores comuns: tráfego estranho, contas bloqueadas, arquivos alterados, picos de consumo, logs apagados" ] },
    { t: "Ataques a senhas", p: [
      "Força bruta tenta todas as combinações; dicionário usa listas de palavras",
      "Password spraying: poucas senhas comuns contra muitas contas (evita bloqueio)",
      "Credential stuffing: reutiliza credenciais vazadas em outros serviços",
      "Rainbow table = hashes pré-calculados; salt anula esse ataque",
      "Pass-the-hash usa o hash roubado sem conhecer a senha (NTLM)",
      "Defesas: MFA, bloqueio por tentativas, senhas longas, salt, gerenciador de senhas" ] },
    { t: "Ataques a aplicações web e APIs", p: [
      "SQL injection insere comandos SQL; defesa: consultas parametrizadas e validação de entrada",
      "XSS injeta script no navegador da vítima (refletido, armazenado, DOM); defesa: codificar a saída",
      "CSRF faz o navegador autenticado enviar requisições indesejadas; defesa: token anti-CSRF",
      "SSRF faz o servidor requisitar recursos internos (ex.: metadados de nuvem)",
      "Directory traversal (../) acessa arquivos fora da pasta; command injection executa comandos do SO",
      "Buffer overflow, race condition (TOCTOU), replay e session hijacking",
      "APIs: autenticação e autorização frágeis, falta de limite de taxa, exposição excessiva de dados" ] },
    { t: "Ataques sem fio e Bluetooth", p: [
      "Evil twin: AP falso com o mesmo SSID; rogue AP: AP não autorizado ligado à rede",
      "Deauthentication derruba clientes (DoS) para capturar o handshake; WPS é vulnerável a força bruta",
      "Bluejacking envia mensagens; bluesnarfing rouba dados; jamming interfere no sinal",
      "NFC/RFID: skimming, relay e eavesdropping de curta distância" ] },
    { t: "Engenharia social: variações", p: [
      "Phishing (e-mail), smishing (SMS), vishing (voz), whaling (executivos), spear phishing (alvo específico)",
      "Pretexting cria uma história; BEC/fraude de fatura engana o financeiro; typosquatting usa domínios parecidos",
      "Watering hole compromete um site que o alvo visita; tailgating / piggybacking segue alguém em área restrita",
      "Defesa: treinamento, simulações de phishing, verificação por outro canal" ] },
  ]);
  add(3, [
    { t: "Autenticação Wi-Fi e NAC", p: [
      "WEP (RC4) quebrado; WPA (TKIP) obsoleto; WPA2 usa AES-CCMP; WPA3 usa SAE e protege contra ataque offline",
      "Personal usa PSK; Enterprise usa 802.1X com servidor RADIUS (EAP-TLS, PEAP, EAP-TTLS)",
      "802.1X: suplicante (cliente), autenticador (switch/AP), servidor de autenticação (RADIUS)",
      "NAC verifica a postura do dispositivo (patches, antivírus) e coloca em quarentena se não conforme",
      "Site survey e heat map planejam a cobertura; WIPS detecta APs falsos" ] },
    { t: "Dispositivos de segurança de rede", p: [
      "Firewall com estado (stateful) acompanha conexões; NGFW inspeciona aplicações e usuários",
      "WAF protege aplicações web (SQLi, XSS); proxy reverso fica na frente dos servidores",
      "SWG e filtro web controlam a navegação; UTM reúne várias funções em um só equipamento",
      "IDS detecta e alerta (passivo); IPS bloqueia (inline); detecção por assinatura, anomalia ou heurística",
      "Load balancer distribui carga (disponibilidade); jump server é o ponto único de acesso administrativo",
      "Honeypot / honeynet atraem atacantes para estudo" ] },
    { t: "Segurança de endpoints e hardening", p: [
      "EPP previne; EDR detecta e responde; XDR correlaciona vários domínios",
      "HIDS/HIPS no host; FIM monitora arquivos críticos; DLP evita vazamento de dados",
      "Hardening: remover serviços e contas desnecessários, desativar portas, aplicar patches, baselines de configuração",
      "Sandbox executa código suspeito isolado; application allowlist só permite programas aprovados",
      "Secure Boot e TPM protegem a cadeia de inicialização; FDE protege dados em repouso" ] },
    { t: "Zonas de segurança e segmentação", p: [
      "DMZ (screened subnet) isola servidores expostos à internet da rede interna",
      "Segmentação por VLAN, ACL e microssegmentação limita movimento lateral",
      "Zero Trust: nunca confiar, sempre verificar; plano de controle (policy engine/administrator) e plano de dados (policy enforcement point)",
      "Air gap isola totalmente; redes OT/ICS ficam separadas da TI" ] },
  ]);
  add(4, [
    { t: "Forense digital", p: [
      "Ordem de volatilidade: registradores/cache, memória, estado da rede, processos, disco, logs remotos, backups",
      "Cadeia de custódia documenta quem manteve a evidência; hash prova que não foi alterada",
      "Trabalhar sobre cópia (imagem bit a bit) com bloqueador de escrita; legal hold preserva dados",
      "Etapas: identificar, preservar, coletar, analisar, relatar" ] },
    { t: "Monitoramento e logs", p: [
      "SIEM centraliza e correlaciona logs; SOAR automatiza respostas com playbooks",
      "NetFlow/IPFIX mostram metadados do tráfego; captura de pacotes (PCAP) mostra o conteúdo",
      "SNMP monitora dispositivos (v3 é o seguro); syslog envia logs para um servidor central",
      "Tuning reduz falsos positivos; baseline define o comportamento normal" ] },
    { t: "Gestão de vulnerabilidades", p: [
      "Varredura com credenciais (credentialed) é mais precisa; sem credenciais mostra a visão do atacante",
      "CVE identifica a falha; CVSS dá a gravidade (0 a 10); falso positivo x falso negativo",
      "Priorizar por criticidade do ativo, exploração ativa e exposição; depois patch, mitigar ou aceitar o risco",
      "Threat hunting, OSINT, dark web e feeds de inteligência alimentam a análise" ] },
  ]);
})();
