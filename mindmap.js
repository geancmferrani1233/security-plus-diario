// Mapa mental SY0-701 — resumo em PT-BR (redação própria) a partir do Study Guide em PDF (Packt).
// Estrutura: domínio -> tópicos -> pontos-chave. Termos em inglês entre parênteses porque a prova usa os dois idiomas.
const MAP = [
{ d: 1, color: "#1cb0f6", topics: [
  { t: "Tríades CID (CIA) e DAD", p: [
    "CID (em inglês, CIA): Confidencialidade (cripto, senhas, biometria), Integridade (hash, checksum), Disponibilidade (redundância, acesso à rede)",
    "DAD é o objetivo do atacante (inverso da CID): Disclosure, Alteration, Denial (o PDF escreve 'Deniability', mas o termo da prova é Denial)",
    "Não repúdio (non-repudiation): quem fez não pode negar — assinatura digital" ] },
  { t: "NIST Cybersecurity Framework (5 funções)", p: [
    "Identify: avaliar riscos, ameaças e vulnerabilidades",
    "Protect: segurança embutida em cada etapa do ciclo de vida",
    "Detect: monitoramento contínuo",
    "Respond: identificar, analisar, conter e erradicar",
    "Recover: restaurar sistemas e dados",
    "Atenção: o CSF 2.0 (2024) acrescentou uma sexta função, Govern; o PDF descreve a versão com 5 funções" ] },
  { t: "Gap analysis e baselines", p: [
    "Gap analysis compara o estado atual com o exigido por um framework; gera nota por seção, controles ausentes e recomendações",
    "Baseline = padrão mínimo para um ambiente",
    "Scoping remove o que não se aplica · Tailoring personaliza · Compensating substitui · Supplementing acrescenta",
    "Defense in depth: camadas diversas e independentes, sem efeito cascata" ] },
  { t: "Categorias de controles", p: [
    "Técnico (lógico): firewall, antimalware, ACL",
    "Operacional: feito por pessoas — guardas, treinamento",
    "Gerencial: supervisão — avaliação de risco, políticas" ] },
  { t: "Tipos funcionais de controles", p: [
    "Preventivo: reduz a chance do ataque (ACL, antimalware)",
    "Detectivo: identifica e registra (logs, auditoria)",
    "Corretivo: reduz o impacto (backup, patch)",
    "Físico: alarmes, câmeras, guardas",
    "Dissuasivo (deterrent): desencoraja (placas, avisos legais)",
    "Compensatório: substitui o controle principal (ex.: isolar sistema sem patch)" ] },
  { t: "Papéis e equipes", p: [
    "CISO/CSO: responsável pelo programa de segurança",
    "SOC: monitora e protege ativos 24x7",
    "CSIRT/CIRT/CERT: ponto único para incidentes",
    "DevSecOps: segurança desde o início (shift left)" ] },
  { t: "Criptografia — conceitos", p: [
    "Hash: saída de tamanho fixo (SHA-256 = 256 bits; MD5 = 128 bits e fraco); colisão = dois textos, mesmo hash",
    "Birthday attack explora colisões de hash",
    "Substituição (ROT13) x transposição (reordena as letras)",
    "Simétrica: mesma chave, rápida, para volume; stream (bit a bit, usa IV) e block (blocos de 128 bits, usa padding)",
    "Assimétrica: par público/privado, pesada; usada em troca de chaves, autenticação e não repúdio (RSA)",
    "Assinatura digital = hash + chave privada" ] },
  { t: "Salting, stretching e outras tecnologias", p: [
    "Salt: valor aleatório (não secreto) somado à senha antes do hash; derrota rainbow tables",
    "Key stretching (PBKDF2): processamento extra por chave, torna a força bruta mais lenta",
    "Criptografia homomórfica: calcula sobre dados cifrados",
    "Blockchain: blocos encadeados por hash",
    "Esteganografia: esconder mensagem em um arquivo (covertext)" ] },
  { t: "PKI e certificados", p: [
    "CA emite e garante certificados; RA registra usuários; CSR é o pedido",
    "Modelos: CA única (risco total) ou hierárquica (raiz + intermediárias); raiz fica offline",
    "Campos: serial, issuer, validade, subject (CN), chave pública, SAN (nomes DNS, preferido)",
    "DV prova o domínio; EV exige verificação da identidade legal; wildcard cobre subdomínios",
    "EKU: server auth, client auth, code signing, e-mail" ] },
  { t: "Gestão de chaves e certificados", p: [
    "Ciclo: geração, certificado, armazenamento, revogação, expiração e renovação",
    "Key escrow: terceiro guarda a chave",
    "Renovar com a mesma chave = key renewal; com chave nova = rekey",
    "Revogado é definitivo; suspenso (certificate hold) pode voltar",
    "Motivos: comprometimento da chave ou da CA, superseded, cessation of operation" ] },
  { t: "Zero Trust", p: [
    "Nenhuma confiança implícita por zona; assuma que há um atacante na rede",
    "Verificação contínua, acesso por sessão e limitação do 'blast radius' (NIST SP 800-207)",
    "Microsegmentação aplica política a um único nó" ] },
]},
{ d: 2, color: "#ff4b4b", topics: [
  { t: "Vulnerabilidade, ameaça e risco", p: [
    "Vulnerabilidade = fraqueza; ameaça = intenção + capacidade; risco = probabilidade x impacto",
    "Ameaça existe sem vulnerabilidade, mas risco precisa de ameaça",
    "Vetor de ataque = caminho; superfície de ataque = todos os pontos possíveis" ] },
  { t: "Threat actors — atributos", p: [
    "Localização: interno (tem permissões) ou externo",
    "Recursos/financiamento e sofisticação/capacidade",
    "Intenção e motivação (ganho, curiosidade, vingança, ideologia)",
    "Estruturado e direcionado x não estruturado e oportunista" ] },
  { t: "Threat actors — quem é quem", p: [
    "Script kiddie: ferramentas prontas, pouca habilidade",
    "Hacktivista: ataca por causa política ou social",
    "Crime organizado: busca dinheiro, atua de várias jurisdições",
    "Estado-nação/APT: muitos recursos, espionagem e guerra, acesso persistente",
    "Insider: comprometido, descontente, espião, shadow IT, acidental",
    "White hat (autorizado), black hat, gray hat" ] },
  { t: "Vetores de ataque", p: [
    "Acesso direto, mídia removível, e-mail, SMS/IM, web e redes sociais, remoto/wireless, nuvem, cadeia de suprimentos",
    "Redes inseguras: porta cabeada, Wi-Fi, Bluetooth, credenciais padrão, porta de serviço aberta",
    "Vetor por isca (lure-based): USB (drop attack), executável, documento, imagem",
    "Zero-click: o exploit dispara só por receber ou ver o conteúdo" ] },
  { t: "Software vulnerável e legado", p: [
    "Sistema sem suporte do fabricante: isolar é controle compensatório",
    "Exploit remoto (por rede) x local (sessão autenticada)",
    "Overflow, esgotamento de recursos, memory leak, race condition",
    "Sideloading, rooting e jailbreaking enfraquecem o dispositivo" ] },
  { t: "Engenharia social", p: [
    "Phishing (e-mail), spear phishing (alvo específico), whaling (executivos), angler (redes sociais)",
    "Vishing (voz), smishing (SMS)",
    "Tailgating (segue sem autorização) x piggybacking (entra com a permissão de alguém)",
    "Baiting, shoulder surfing, dumpster diving, hoax",
    "Pharming (DNS), typosquatting, watering hole",
    "Influence campaigns / hybrid warfare" ] },
  { t: "Malware", p: [
    "Vírus precisa de hospedeiro; worm se espalha sozinho pela rede; fileless roda na memória",
    "Spyware, keylogger, rootkit, backdoor, ransomware, logic bomb",
    "Indicadores: processos estranhos, tráfego anômalo, alterações em arquivos" ] },
  { t: "Ataques de senha e credenciais", p: [
    "Força bruta, dicionário, password spraying",
    "Credential stuffing (credenciais vazadas), pass-the-hash",
    "Defesa: bloqueio de conta, MFA, salt e stretching" ] },
  { t: "Ataques de rede (camadas 1–3)", p: [
    "MAC cloning, ARP poisoning (ARP sem autenticação), MAC flooding (enche a tabela do switch)",
    "Defesas: port security / MAC limiting, DHCP snooping, NAC, segurança física das portas",
    "Roteamento: route injection, source routing, BGP hijacking" ] },
  { t: "Ataques a aplicações web", p: [
    "SQL injection, XSS, CSRF, command injection, directory traversal",
    "Replay, API attacks, clickjacking, SSL strip, downgrade",
    "URL e percent encoding podem esconder payloads",
    "Defesas: input validation no servidor, prepared statements, output encoding, CSP, HSTS" ] },
  { t: "Escalonamento e TTPs", p: [
    "Privilege escalation: obter permissões maiores que as concedidas",
    "TTPs: táticas, técnicas e procedimentos descrevem o comportamento do adversário",
    "Tratamento de erros não deve vazar detalhes internos" ] },
]},
{ d: 3, color: "#58cc02", topics: [
  { t: "Dispositivos de rede e camadas OSI", p: [
    "Switch e AP: camada 2 (MAC) · Roteador: camada 3 (IP)",
    "Firewall: camada 3 ou superior (ACL) · Load balancer: camada 4 ou superior",
    "DNS: camada 7 (resolve nomes)" ] },
  { t: "Zonas, DMZ e segmentação", p: [
    "Intranet (confiável), extranet (semiconfiável), internet/guest (não confiável)",
    "DMZ (rede de perímetro) abriga hosts voltados à internet",
    "Firewall triple-homed: DMZ, pública e LAN",
    "Tráfego north-south (entra/sai do data center) x east-west (entre servidores)" ] },
  { t: "Posicionamento de dispositivos", p: [
    "Preventivos no limite do segmento; detectivos dentro do perímetro",
    "Inline (no caminho do cabo, pode bloquear) x monitor (SPAN/TAP, só observa)",
    "SPAN pode perder frames; TAP copia todos",
    "Fail-open prioriza disponibilidade; fail-closed prioriza confidencialidade e integridade",
    "Ativo x passivo" ] },
  { t: "Firewalls e proxies", p: [
    "Packet filter stateless: só ACL, leve; stateful guarda tabela de estados e verifica o handshake TCP",
    "Firewall de aplicação (camada 7) confere se o protocolo bate com a porta",
    "iptables: chains INPUT/OUTPUT/FORWARD com política padrão",
    "Proxy transparente (forçado) x não transparente; proxy reverso protege servidores" ] },
  { t: "Acesso remoto e VPN", p: [
    "IPsec na camada 3: AH (integridade) e ESP (confidencialidade + integridade)",
    "Modo transporte (host a host, só o payload) x modo túnel (entre gateways, pacote inteiro)",
    "IKE: fase 1 cria canal seguro (Diffie-Hellman); fase 2 negocia cifras",
    "TLS VPN: OpenVPN, SSTP · Always-on VPN",
    "Split tunnel (internet direta) x full tunnel (tudo pela empresa, mais seguro)",
    "Gerenciamento out-of-band; SSH usa host key" ] },
  { t: "Protocolos seguros e portas", p: [
    "SSH/SFTP 22 · HTTPS 443 · DNS 53 · RDP 3389 · LDAPS 636 · SMB 445",
    "SMTP: 25 relay, 587 submission, 465 TLS implícito · IMAPS 993",
    "FTPS implícito usa 990; STARTTLS é TLS explícito/oportunista",
    "TLS 1.3 elimina recursos inseguros e mitiga downgrade; NTS autentica o tempo",
    "LDAP: simple bind (texto claro) < SASL < LDAPS" ] },
  { t: "Nuvem", p: [
    "Modelos: pública, privada hospedada, privada, comunitária",
    "Serviços: IaaS, PaaS, SaaS, FaaS; MSSP e SECaaS",
    "Responsabilidade compartilhada: a responsabilidade legal continua com a empresa",
    "VPC isolada por padrão; VPC endpoint; replicação local, regional e geo-redundante (GRS)",
    "Hot x cold storage; CASB (forward proxy, reverse proxy, API)" ] },
  { t: "Arquitetura moderna e IaC", p: [
    "SOA x microsserviços (independentes e desacoplados)",
    "Automação (uma tarefa) x orquestração (sequência de tarefas)",
    "SOAP (XML) x REST (HTTP)",
    "Serverless/FaaS: sem gerenciar servidores",
    "IaC: idempotência, elimina snowflake systems, sistemas imutáveis",
    "Edge/fog computing: processar perto da origem" ] },
  { t: "Embarcados, ICS e IoT", p: [
    "Sistemas embarcados e ICS/SCADA têm ciclo de patch lento",
    "Isolar em redes próprias; trocar credenciais padrão" ] },
  { t: "Dispositivos móveis", p: [
    "Modelos: BYOD, COBO, COPE, CYOD",
    "MDM controla o dispositivo; MAM controla os aplicativos; EMM engloba ambos",
    "Containerização separa a parte corporativa; remote wipe; criptografia total",
    "Geofencing e geotagging; GPS x IPS",
    "Wi-Fi Direct, tethering, Bluetooth (bluejacking x bluesnarfing), RFID (skimming), micro-ondas P2P/P2M" ] },
  { t: "Resiliência e segurança física", p: [
    "Backups: completo; incremental (desde o último backup); diferencial (desde o último completo). Restaurar incremental = último completo + todos os incrementais",
    "Regra 3-2-1: 3 cópias, 2 tipos de mídia, 1 fora do local (o PDF cita '4 cópias', mas o padrão da prova é 3 cópias)",
    "Snapshots/VSS para arquivos abertos; fita é barata e lenta na restauração",
    "Redundância: RAID 1 espelha (50% de eficiência), RAID 5 = paridade (1 disco), RAID 6 = paridade dupla (2 discos)",
    "Alta disponibilidade, scale up (mais poder) x scale out (mais recursos em paralelo), elasticidade, NIC teaming, UPS e gerador",
    "Replicação síncrona (réplicas sempre iguais) x assíncrona (copia em intervalos)",
    "Ordem de restauração: energia, switches/roteadores, firewalls, servidores de rede (DHCP/DNS), bancos de dados, front-end, clientes",
    "Sites de recuperação: hot (failover quase imediato), warm (precisa carregar os dados mais recentes), cold (espaço vazio)",
    "Engano ativo: honeypot, honeynet, honeyfile, DNS sinkhole",
    "Controles físicos: bollards, cercas, câmeras, travas, guardas" ] },
]},
{ d: 4, color: "#ffc800", topics: [
  { t: "IAM — conceitos", p: [
    "Quatro fases: identificação, autenticação, autorização e auditoria",
    "Ameaças: spoofing, roubo de identidade, keylogging, escalonamento, vazamento" ] },
  { t: "Fatores de autenticação", p: [
    "Algo que você sabe, tem, é ou faz",
    "MFA exige fatores de categorias diferentes (PIN + data de nascimento NÃO é MFA)",
    "Atributos: onde você está, o que você pode fazer, o que você exibe, quem você conhece" ] },
  { t: "Biometria", p: [
    "FRR (tipo I): legítimo rejeitado · FAR (tipo II): invasor aceito",
    "CER: onde FRR e FAR se cruzam — quanto menor, melhor",
    "Digital (barata), facial, retina (precisa, cara), íris, voz, gait, digitação",
    "Autenticação contínua confirma que é o mesmo usuário" ] },
  { t: "Senhas", p: [
    "NIST atual: sem regras de complexidade, sem expiração periódica; bloquear senhas comuns",
    "Sem dicas de senha; gerenciadores ajudam, mas a senha mestra é crítica" ] },
  { t: "Modelos de controle de acesso", p: [
    "DAC: o dono decide (flexível, fácil de abusar)",
    "MAC: rótulos e níveis de autorização",
    "RBAC: permissões via papéis",
    "ABAC: atributos de sujeito, objeto e ambiente (mais granular)",
    "Linux: r=4, w=2, x=1 · chmod 755 = rwxr-xr-x" ] },
  { t: "Diretórios, federação e SSO", p: [
    "Diretório (LDAP/AD) guarda usuários e permissões; DN: CN, OU, DC",
    "Federação: confiar em contas de outra rede",
    "OAuth (autorização) e OpenID Connect (autenticação)",
    "Kerberos: SSO com KDC, principal e servidor de aplicação" ] },
  { t: "Políticas de conta e PAM", p: [
    "Políticas por local (geofencing), horário (time of day) e impossible travel",
    "Bloqueio (lockout) x desativação de conta; auditoria de uso",
    "PAM: reduzir contas privilegiadas, SAW",
    "JIT / zero standing privileges: elevação temporária (UAC/sudo), password vaulting, credenciais efêmeras" ] },
  { t: "Autenticação local e de rede", p: [
    "Windows local: LSA compara com o hash no SAM",
    "Windows de rede: Kerberos ou NTLM",
    "Linux: /etc/passwd (contas) e /etc/shadow (hashes); PAM" ] },
  { t: "Hardening, Wi-Fi e NAC", p: [
    "Benchmarks e guias (CIS) · remover serviços e portas desnecessários",
    "Wi-Fi: WPA3 é o mais seguro; 802.1X/EAP para autenticação corporativa",
    "NAC: verifica a postura do dispositivo (health policy)" ] },
  { t: "E-mail e web seguros", p: [
    "SPF (IPs autorizados no DNS), DKIM (assinatura), DMARC (política com base em SPF e DKIM)",
    "S/MIME: autenticação e confidencialidade por mensagem",
    "Email gateway: antispam, antivírus, detecção de phishing",
    "Cabeçalhos: HSTS, CSP, Cache-Control" ] },
  { t: "Codificação segura", p: [
    "Validação e normalização da entrada no servidor; codificação de saída",
    "Código inalcançável (unreachable) x dead code",
    "SAST (estática), manual code review, DAST (dinâmica), fuzzing, stress testing",
    "Reuso de código, bibliotecas, SDK e stored procedures exigem cuidado" ] },
  { t: "Resposta a incidentes", p: [
    "Fases: preparação, identificação, contenção, erradicação, recuperação, lições aprendidas",
    "Playbook: SOP orientado a dados · Plano de comunicação (need-to-know)",
    "Envolver Jurídico, RH e marketing",
    "Priorizar por integridade dos dados, downtime, impacto econômico, escopo, tempo de detecção e recuperação",
    "Exercícios: tabletop, walkthrough, simulation (red, blue e white team)" ] },
  { t: "Frameworks de análise", p: [
    "Cyber Kill Chain: estágios do ataque",
    "MITRE ATT&CK: banco de táticas e técnicas (TTPs) com IDs",
    "Diamond Model: adversário, capacidade, infraestrutura e vítima" ] },
  { t: "Logs, SIEM e monitoramento", p: [
    "SIEM correlaciona eventos; o desafio é reduzir falsos positivos",
    "Syslog (rsyslog, syslog-ng), journald/journalctl",
    "Logs do Windows: Application, Security, System, Setup, Forwarded Events",
    "HTTP: 4xx = erro do cliente, 5xx = erro do servidor",
    "Trend analysis: frequência, volume e desvio estatístico" ] },
  { t: "Forense", p: [
    "Cadeia de custódia documenta quem manteve a evidência",
    "Ordem de volatilidade: do mais volátil (memória) ao menos",
    "Hash prova que a imagem não foi alterada",
    "Política de retenção de logs" ] },
  { t: "Gestão de vulnerabilidades", p: [
    "Scan x pen test; credentialed scan acha mais",
    "Falso positivo x falso negativo; priorizar por CVSS, criticidade e exposição",
    "Zero-day, bug bounty, divulgação responsável, CVE (catálogo), NVD (pontuações CVSS), CVSS: none, low, medium, high, critical",
    "Threat intelligence: STIX (formato dos IoCs) e TAXII (transporte); fontes proprietárias, OSINT, ISACs",
    "Matriz: verdadeiro positivo, falso positivo, verdadeiro negativo, falso negativo",
    "Remediação: patch, compensação, aceitação documentada" ] },
]},
{ d: 5, color: "#ce82ff", topics: [
  { t: "Regulamentos e padrões", p: [
    "SOX (empresas de capital aberto), HIPAA (saúde), GLBA (finanças), FISMA (agências federais)",
    "GDPR atinge empresas que processam dados de pessoas na UE, onde quer que estejam",
    "ISO 27001 (paga) faz parte da série 27k; ISO 31000 trata de risco corporativo (ERM)",
    "CSA: guia de segurança em nuvem e Cloud Controls Matrix",
    "SOC 2 Type 1 (desenho) x Type 2 (eficácia em 6–12 meses); SOC 3 é público" ] },
  { t: "Governança e papéis", p: [
    "Conselho e diretoria definem direção, financiam e exercem due care",
    "CISO é responsável pelo programa; Privacy Officer e Compliance Officer apoiam",
    "Owner decide o acesso, custodian gerencia os controles, usuário segue as políticas" ] },
  { t: "Documentos de governança", p: [
    "Política (alto nível) > padrão (especificação) > procedimento (passos); guideline é orientação",
    "AUP: regras de uso aceitável · NDA: sigilo · MOU: acordo preliminar · SLA: nível de serviço · BPA: parceria",
    "Planos: IR, BCP, DRP" ] },
  { t: "Mudança e configuração", p: [
    "Mudanças: standard, normal, major e emergency",
    "KPIs: mudanças bem-sucedidas, backlog, emergências",
    "Configuration item, baseline configuration, provisionamento automatizado",
    "Idempotência e sistemas imutáveis" ] },
  { t: "Automação e scripts", p: [
    "Python, PowerShell, Bash e macros automatizam tarefas",
    "Atacantes usam as mesmas ferramentas (adversarial scripting)",
    "Automação elimina erro humano; orquestração encadeia tarefas" ] },
  { t: "Processo de gestão de riscos", p: [
    "Identificar ativos, vulnerabilidades e ameaças; definir salvaguardas; decidir o que é aceitável",
    "Quantitativa: SLE = valor x EF · ALE = SLE x ARO",
    "Qualitativa: alto, médio e baixo",
    "Estratégias: mitigar, evitar, transferir (seguro) e aceitar",
    "Risco inerente x residual · risk appetite · risk register" ] },
  { t: "BIA e continuidade", p: [
    "BIA mede perdas e define funções essenciais (MEF)",
    "MTD (parada máxima tolerável), RTO (tempo-alvo), WRT (reintegração), RPO (perda máxima de dados)",
    "MTBF (reparáveis) x MTTF (não reparáveis); MTTR (tempo para reparar)",
    "SPOF: mitigar com redundância",
    "Exercícios de DR: tabletop, functional, full-scale" ] },
  { t: "Terceiros e contratos", p: [
    "Vendor (commodity) x business partner (relação próxima)",
    "Riscos: o fornecedor acessa ou hospeda seus dados",
    "EOL (para de vender) x EOSL (sem suporte e atualizações)",
    "Dá para terceirizar o serviço, mas não a responsabilidade legal" ] },
  { t: "Privacidade e proteção de dados", p: [
    "Classificação: pública, privada/pessoal, sensível, confidencial, crítica, proprietária",
    "Data owner (responsabilidade final), data steward (qualidade e rótulos), data custodian (controles técnicos), DPO (dados pessoais)",
    "Controller decide o porquê e o como; processor trata os dados seguindo as instruções do controller",
    "Soberania de dados: a jurisdição restringe processar e guardar dados fora do seu território",
    "GDPR: avisar os afetados em até 72 horas",
    "Estados do dado: em repouso, em trânsito e em uso",
    "DLP: política no servidor, agentes de endpoint e de rede; remediação por block, quarantine ou tombstone",
    "Minimização, pseudonimização (reversível com outra fonte), mascaramento (substitui por 'x'), tokenização (token + cofre separado)",
    "Acordos: SLA, ISA (interconexão), NDA, acordo de compartilhamento e uso de dados" ] },
  { t: "Auditoria e pen test", p: [
    "Auditorias dão garantia (assurance) sobre os controles",
    "Ciclo do pen test: reconhecimento, exploração inicial, persistência, escalonamento de privilégio, movimento lateral, pivoting, ações sobre o objetivo, limpeza",
    "Parecer de auditoria: unqualified (sem ressalvas), qualified (desvios menores), adverse (não conforme), disclaimer (sem opinião)",
    "SOC 1 = controles sobre demonstrações financeiras; SOC 2 = segurança, disponibilidade e privacidade; SOC 3 = versão pública",
    "Rules of engagement definem o escopo" ] },
]},
];
