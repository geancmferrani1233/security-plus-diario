// Alinhamento com a lista oficial de siglas da CompTIA (SY0-701 v7.0): a prova usa a redação da CompTIA.
// Onde ela difere do nome tecnicamente mais preciso, mostramos os dois.
(function () {
  const set = (k, en, pt, def) => { const g = GLOSS.find(x => x[0] === k); if (!g) return; if (en) g[1] = en; if (pt) g[2] = pt; if (def) g[3] += " " + def; };
  set("BPA", "Business Partners Agreement", null, "(Redação da CompTIA.)");
  set("DPO", "Data Privacy Officer (CompTIA); também Data Protection Officer", null, "");
  set("OWASP", "Open Worldwide Application Security Project (nome atual; antes Open Web…)", "Projeto aberto mundial de segurança de aplicações", "");
  set("SPIM", "Spam over Internet Messaging (CompTIA); também Spam over Instant Messaging", null, "");
  set("CVE", "Common Vulnerability Enumeration (CompTIA); tecnicamente Common Vulnerabilities and Exposures", null, "Na prova, aceite as duas formas.");
  set("STIX", "Structured Threat Information eXchange (CompTIA); no padrão original, Expression", null, "");
  set("ESP", "Encapsulated Security Payload (CompTIA); também Encapsulating Security Payload", null, "");
  set("ISO", "International Standards Organization (CompTIA); oficialmente International Organization for Standardization", null, "");
  set("RAID", "Redundant Array of Inexpensive Disks (CompTIA); hoje também Independent Disks", null, "");
  set("DES / 3DES", "Digital Encryption Standard (CompTIA); tecnicamente Data Encryption Standard", null, "");
  set("SFTP", "Secured File Transfer Protocol (CompTIA); SSH File Transfer Protocol", null, "");
  set("FTPS", "Secured File Transfer Protocol (CompTIA); FTP over SSL/TLS", null, "");
  const add = g => { if (!GLOSS.some(x => x[0] === g[0])) GLOSS.push(g); };
  add(["RBAC (dois significados)", "Role-based / Rule-based Access Control", "Controle de acesso baseado em função / em regra", "Na lista oficial da CompTIA a sigla RBAC aparece para os dois. O contexto da questão diz qual é: papéis (role) ou regras (rule)."]);
  add(["PAM (dois significados)", "Privileged Access Management / Pluggable Authentication Modules", "Gestão de acesso privilegiado / módulos de autenticação plugáveis", "A lista da CompTIA traz os dois. O objetivo 4.6 trata do PAM de acesso privilegiado (JIT, cofre, credenciais efêmeras)."]);
  add(["SoC / SOC", "System on Chip / Security Operations Center", "Sistema em um chip / Centro de operações de segurança", "A lista oficial usa as duas formas. Preste atenção à capitalização e ao contexto."]);
  GLOSS.sort((a, b) => a[0].localeCompare(b[0], "en", { sensitivity: "base" }));
})();
