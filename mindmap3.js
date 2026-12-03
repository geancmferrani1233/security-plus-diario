// Tópicos para fechar lacunas apontadas pelo PDF oficial de objetivos SY0-701 v7.0. Redação própria em PT-BR.
(function () {
  const add = (d, topics) => { const x = MAP.find(m => m.d === d); if (x) topics.forEach(t => { if (!x.topics.some(y => y.t === t.t)) x.topics.push(t); }); };
  add(1, [
    { t: "Segurança física e tecnologias de engano (1.2)", p: [
      "Físico: bollards (veículos), vestíbulo de controle de acesso (anti-tailgating), cercas, vigilância por vídeo, guarda, crachá, iluminação",
      "Sensores: infravermelho, pressão, micro-ondas, ultrassônico",
      "Engano e disrupção: honeypot, honeynet, honeyfile, honeytoken",
      "Zero Trust — plano de controle: identidade adaptativa, redução do escopo de ameaça, acesso orientado por políticas, Policy Engine e Policy Administrator",
      "Zero Trust — plano de dados: zonas de confiança implícita, sujeito/sistema, Policy Enforcement Point",
      "Não repúdio: o autor não consegue negar a ação (assinatura digital + logs)" ] },
    { t: "Gestão de mudanças e impacto na segurança (1.3)", p: [
      "Processos: aprovação, responsável, partes interessadas, análise de impacto, resultados de teste, plano de reversão (backout), janela de manutenção, SOP",
      "Implicações técnicas: allow/deny lists, atividades restritas, indisponibilidade, reinício de serviço ou aplicação, sistemas legados, dependências",
      "Documentação: atualizar diagramas, políticas e procedimentos",
      "Controle de versão registra histórico e permite reverter" ] },
    { t: "Ferramentas e técnicas de criptografia (1.4)", p: [
      "Níveis: disco completo, partição, arquivo, volume, banco de dados, registro; também em trânsito (TLS)",
      "TPM (chip da placa), HSM (dispositivo dedicado), sistema de gestão de chaves (KMS), secure enclave (área isolada do processador)",
      "Key escrow: cópia da chave guardada por terceiro confiável",
      "Ofuscação: esteganografia, tokenização, mascaramento de dados",
      "Hash + salt, alongamento de chave (PBKDF2), assinatura digital, blockchain (livro-razão público)",
      "Certificados: CA, raiz de confiança, CRL e OCSP (revogação), autoassinado, de terceiros, CSR, wildcard" ] },
  ]);
  add(2, [
    { t: "Agentes e motivações (2.1)", p: [
      "Atores: Estado-nação, não qualificado, hacktivista, interno, crime organizado, shadow IT",
      "Atributos: interno/externo, recursos e financiamento, sofisticação",
      "Motivações: exfiltração de dados, espionagem, interrupção de serviço, chantagem, ganho financeiro, convicção política ou filosófica, ética, vingança, caos, guerra" ] },
    { t: "Vetores e superfícies de ataque (2.2)", p: [
      "Mensagem (e-mail, SMS, IM), imagem, arquivo, chamada de voz, mídia removível",
      "Software vulnerável: com agente (client-based) ou sem agente (agentless); sistemas sem suporte",
      "Redes inseguras: sem fio, cabeada, Bluetooth; portas abertas; credenciais padrão",
      "Cadeia de suprimentos: MSPs, fornecedores, provedores",
      "Humano: phishing, vishing, smishing, desinformação, personificação, BEC, pretexting, watering hole, personificação de marca, typosquatting" ] },
    { t: "Tipos de vulnerabilidade (2.3)", p: [
      "Aplicação: injeção de memória, buffer overflow, race condition (TOC/TOU), atualização maliciosa",
      "SO, web (SQLi, XSS), hardware (firmware, fim de vida, legado)",
      "Virtualização: VM escape, reutilização de recursos",
      "Nuvem, cadeia de suprimentos (serviço, hardware, software), criptografia, má configuração",
      "Dispositivos móveis: side loading e jailbreaking; zero-day" ] },
    { t: "Indicadores de atividade maliciosa (2.4)", p: [
      "Malware: ransomware, trojan, worm, spyware, bloatware, vírus, keylogger, logic bomb, rootkit",
      "Físicos: força bruta, clonagem de RFID, ambientais",
      "Rede: DDoS amplificado e refletido, DNS, sem fio, on-path, credential replay, código malicioso",
      "Cripto: downgrade, colisão, aniversário (birthday)",
      "Indicadores: bloqueio de conta, sessões simultâneas, conteúdo bloqueado, viagem impossível, alto consumo de recursos, recurso inacessível, logs fora de ciclo, logs ausentes" ] },
    { t: "Técnicas de mitigação (2.5)", p: [
      "Segmentação, controle de acesso (ACL, permissões), allow list de aplicações, isolamento",
      "Patching, criptografia, monitoramento, menor privilégio, imposição de configuração, descomissionamento",
      "Hardening: criptografar, endpoint protection, firewall de host, HIPS, desativar portas e protocolos, trocar senhas padrão, remover software desnecessário" ] },
  ]);
  add(3, [
    { t: "Arquitetura: considerações (3.1)", p: [
      "Nuvem: matriz de responsabilidade, híbrido, terceiros; IaC, serverless, microsserviços",
      "Rede: isolamento físico (air gap), segmentação lógica, SDN; on-premises; centralizado x descentralizado",
      "Containers, virtualização, IoT, ICS/SCADA, RTOS, embarcados, alta disponibilidade",
      "Considerações: disponibilidade, resiliência, custo, resposta, escalabilidade, facilidade de implantação, transferência de risco, recuperação, patches (ou falta deles), energia, computação" ] },
    { t: "Infraestrutura segura (3.2)", p: [
      "Posicionamento, zonas, superfície de ataque, falha aberta (fail-open) x fechada (fail-closed)",
      "Ativo x passivo; inline x tap/monitor",
      "Appliances: jump server, proxy, IPS/IDS, load balancer, sensores; port security (802.1X, EAP)",
      "Firewalls: WAF, UTM, NGFW, camada 4 x camada 7",
      "Acesso seguro: VPN, acesso remoto, túnel (TLS, IPsec), SD-WAN, SASE" ] },
    { t: "Proteção de dados (3.3)", p: [
      "Tipos: regulados, segredo comercial, propriedade intelectual, informações legais e financeiras, legíveis e não legíveis por humanos",
      "Classificação: sensível, confidencial, público, restrito, privado, crítico",
      "Estados: em repouso, em trânsito, em uso; soberania de dados; geolocalização",
      "Métodos: restrição geográfica, criptografia, hash, mascaramento, tokenização, ofuscação, segmentação, permissões" ] },
    { t: "Resiliência e recuperação (3.4)", p: [
      "Alta disponibilidade: balanceamento de carga x cluster",
      "Sites: hot (pronto), warm (parcial), cold (vazio); dispersão geográfica",
      "Diversidade de plataformas, multinuvem, continuidade das operações, planejamento de capacidade (pessoas, tecnologia, infraestrutura)",
      "Testes: tabletop, failover, simulação, processamento paralelo",
      "Backups: local e remoto, frequência, criptografia, snapshots, replicação, journaling",
      "Energia: UPS (curto prazo) e gerador (longo prazo)" ] },
  ]);
  add(4, [
    { t: "Técnicas em recursos de computação (4.1)", p: [
      "Baseline seguro: estabelecer, implantar, manter",
      "Alvos de hardening: móveis, estações, switches, roteadores, nuvem, servidores, ICS/SCADA, embarcados, RTOS, IoT",
      "Sem fio: site survey e heat map; WPA3, RADIUS",
      "Móveis: MDM; BYOD, COPE, CYOD; conexão celular, Wi-Fi, Bluetooth",
      "Aplicações: validação de entrada, cookies seguros, análise estática, assinatura de código; sandboxing; monitoramento" ] },
    { t: "Gestão de ativos (4.2)", p: [
      "Aquisição, atribuição (responsável e classificação), monitoramento (inventário e enumeração)",
      "Descarte: sanitização, destruição, certificação, retenção de dados" ] },
    { t: "Gestão de vulnerabilidades (4.3)", p: [
      "Identificação: varredura, análise estática e dinâmica, monitoramento de pacotes, feeds (OSINT, proprietários, ISACs, dark web), pen test, divulgação responsável e bug bounty, auditorias",
      "Análise: confirmar (falso positivo e falso negativo), priorizar, CVSS, CVE, classificação, fator de exposição, variáveis ambientais, impacto, tolerância ao risco",
      "Resposta: patch, seguro, segmentação, controles compensatórios, exceções e isenções",
      "Validação: nova varredura, auditoria, verificação; depois relatório" ] },
    { t: "Alertas e monitoramento (4.4)", p: [
      "Monitorar sistemas, aplicações e infraestrutura",
      "Atividades: agregação de logs, alertas, varreduras, relatórios, arquivamento, resposta (quarentena, ajuste de alertas)",
      "Ferramentas: SCAP, benchmarks, agente x sem agente, SIEM, antivírus, DLP, traps SNMP, NetFlow, scanners" ] },
    { t: "Capacidades corporativas (4.5)", p: [
      "Firewall: regras, ACLs, portas e protocolos, sub-redes protegidas (screened subnet)",
      "IDS/IPS: tendências e assinaturas",
      "Filtro web: agente, proxy central, URL scanning, categorização de conteúdo, regras de bloqueio, reputação; filtragem de DNS",
      "SO: Group Policy, SELinux; protocolos seguros (escolha de protocolo, porta, transporte)",
      "E-mail: SPF (quem pode enviar), DKIM (assinatura), DMARC (política e relatório), gateway",
      "FIM, DLP, NAC, EDR/XDR, análise de comportamento de usuários (UBA)" ] },
    { t: "IAM na prática (4.6)", p: [
      "Provisionamento e desprovisionamento; permissões e implicações; comprovação de identidade",
      "Federação, SSO (LDAP, OAuth, SAML), interoperabilidade, atestação (revisão de acessos)",
      "Controles: obrigatório (MAC), discricionário (DAC), por função (RBAC), por regra, por atributo (ABAC), por horário, menor privilégio",
      "MFA: biometria, tokens físicos/software, chaves de segurança; fatores: saber, ter, ser, estar (onde)",
      "Senhas: tamanho, complexidade, reutilização, expiração, idade; gerenciadores; sem senha (passwordless)",
      "PAM: acesso just-in-time, cofre de senhas, credenciais efêmeras" ] },
    { t: "Automação e orquestração (4.7)", p: [
      "Usos: provisionamento de usuários e recursos, guard rails, grupos de segurança, chamados, escalonamento, habilitar/desabilitar serviços, CI/testes, integrações e APIs",
      "Benefícios: eficiência, impor baselines, configurações padrão, escalar com segurança, retenção de pessoal, tempo de reação, multiplicador de força",
      "Riscos: complexidade, custo, ponto único de falha, dívida técnica, suporte contínuo" ] },
    { t: "Resposta a incidentes e fontes de dados (4.8 e 4.9)", p: [
      "Processo: preparação, detecção, análise, contenção, erradicação, recuperação, lições aprendidas",
      "Treinamento e testes (tabletop, simulação), causa raiz, threat hunting",
      "Forense: legal hold, cadeia de custódia, aquisição, relatório, preservação, e-discovery",
      "Logs: firewall, aplicação, endpoint, SO, IDS/IPS, rede, metadados",
      "Fontes: varreduras de vulnerabilidade, relatórios automáticos, dashboards, captura de pacotes" ] },
  ]);
  add(5, [
    { t: "Governança eficaz (5.1)", p: [
      "Diretrizes (recomendações); políticas (AUP, segurança da informação, BCP, DRP, IR, SDLC, mudanças); padrões (senha, acesso, físico, criptografia); procedimentos (mudanças, entrada e saída, playbooks)",
      "Considerações externas: regulatórias, legais, setor, local/regional, nacional, global",
      "Estruturas: conselhos, comitês, órgãos governamentais; centralizada ou descentralizada",
      "Papéis: proprietário, controlador, processador, custodiante/steward; monitoramento e revisão" ] },
    { t: "Gestão de riscos (5.2)", p: [
      "Avaliação: ad hoc, recorrente, pontual, contínua",
      "Análise: qualitativa x quantitativa; SLE = AV × EF; ALE = SLE × ARO",
      "Registro de riscos: indicadores-chave (KRI), donos, limiar",
      "Tolerância (quanto desvio se aceita) x apetite (expansionista, conservador, neutro)",
      "Estratégias: transferir, aceitar (exceção/isenção), evitar, mitigar",
      "BIA: RTO, RPO, MTTR, MTBF" ] },
    { t: "Risco de terceiros (5.3)", p: [
      "Avaliação: pen test, direito de auditar, auditorias internas, avaliações independentes, análise da cadeia de suprimentos",
      "Seleção: due diligence, conflito de interesses",
      "Acordos: SLA, MOA, MOU, MSA, SOW/WO, NDA, BPA",
      "Monitoramento do fornecedor, questionários, rules of engagement" ] },
    { t: "Conformidade e privacidade (5.4)", p: [
      "Relatórios internos e externos",
      "Consequências: multas, sanções, dano à reputação, perda de licença, impactos contratuais",
      "Monitoramento: due diligence/care, atestação e reconhecimento, interno/externo, automação",
      "Privacidade: implicações legais, titular, controlador x processador, propriedade, inventário e retenção, direito de ser esquecido" ] },
    { t: "Auditorias e avaliações (5.5)", p: [
      "Atestação; internas (conformidade, comitê de auditoria, autoavaliação); externas (regulatórias, exames, independentes)",
      "Pen test: físico, ofensivo, defensivo, integrado",
      "Conhecimento: ambiente conhecido (white), parcialmente conhecido (gray), desconhecido (black)",
      "Reconhecimento: passivo (sem contato) x ativo (interage com o alvo)" ] },
    { t: "Conscientização de segurança (5.6)", p: [
      "Phishing: campanhas, reconhecer tentativas, tratar mensagens reportadas",
      "Comportamento anômalo: arriscado, inesperado, não intencional",
      "Treinamento: políticas, consciência situacional, ameaça interna, senhas, mídia removível e cabos, engenharia social, OPSEC, trabalho híbrido/remoto",
      "Relatório e monitoramento (inicial e recorrente); desenvolvimento e execução do programa" ] },
  ]);
})();
