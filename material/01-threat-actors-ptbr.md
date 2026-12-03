# Threat Actors (Atores de Ameaça) — Material de estudo SY0-701

> Material escrito com palavras próprias, a partir dos objetivos públicos da CompTIA (1.2 e 2.1/2.2) e do Study Guide da Packt. Não é tradução de nenhuma videoaula. Os termos em inglês ficam entre parênteses porque a prova usa os dois idiomas.

**Objetivos cobertos:** 2.1 (comparar ameaças comuns e seus atores) e 2.2 (motivações). Na prova, as perguntas pedem quase sempre que você *reconheça o ator pela descrição* ou *escolha a motivação mais provável*.

---

## 1. Conceitos de base

| Termo | Significado | Como lembrar |
|---|---|---|
| Vulnerabilidade (*vulnerability*) | Fraqueza que pode ser disparada por acidente ou explorada de propósito | A porta destrancada |
| Ameaça (*threat*) | Intenção + capacidade de causar dano | Quem quer entrar |
| Risco (*risk*) | Probabilidade x impacto de um evento | O que pode acontecer e quanto custa |
| Ator de ameaça (*threat actor*) | Quem executa ou causa a ameaça | O adversário |
| Vetor de ataque (*attack vector*) | O caminho usado | A via de entrada |
| Superfície de ataque (*attack surface*) | Todos os pontos onde um ataque seria possível | Todas as portas e janelas |

Dica de prova: *a ameaça pode existir sem vulnerabilidade, mas o risco precisa de uma ameaça.*

---

## 2. Atributos de um ator de ameaça

Para descrever qualquer ator, pergunte quatro coisas:

1. **Localização.** *Interno* (*internal/insider*) já tem conta ou permissão (funcionário, terceiro). *Externo* (*external*) não tem acesso autorizado e precisa de malware ou engenharia social.
2. **Recursos e financiamento** (*resources/funding*). Dinheiro, equipe, ferramentas, tempo.
3. **Nível de sofisticação e capacidade** (*sophistication/capability*). Consegue criar exploits novos ou só usa ferramentas prontas?
4. **Intenção e motivação** (*intent/motivation*). Intenção é o que o atacante quer alcançar; motivação é o porquê.

Também se classifica o ataque como **estruturado e direcionado** (planejado contra alvo específico) ou **não estruturado e oportunista** (disparado em massa).

---

## 3. Os atores

### Unskilled attacker / Script kiddie
Usa ferramentas e scripts prontos sem entender como funcionam. **Pouca capacidade, poucos recursos.** Motivação típica: curiosidade, reconhecimento, diversão, vandalismo.

### Hacktivista (*hacktivist*)
Ataca por uma **causa** política, social ou ideológica. Táticas comuns: *defacement* de sites, DDoS, vazamento de documentos. Capacidade e recursos variam, de média a baixa. Palavras-chave na prova: "protesto", "causa", "ideologia".

### Crime organizado (*organized crime* / criminal syndicate)
Grupos estruturados, com divisão de tarefas, que buscam **ganho financeiro**. Atuam de outras jurisdições, o que dificulta a persecução. Exemplos de ataques: ransomware, fraude, roubo de dados de cartão. **Recursos e sofisticação: altos.**

### Estado-nação (*nation-state*) e APT
Governos ou grupos patrocinados por eles. **Maior nível de recursos e sofisticação.** Motivações: espionagem, **guerra** (*war*), interrupção de infraestrutura crítica, campanhas de influência. APT (*Advanced Persistent Threat*) descreve o modo de agir: invadir e **permanecer por muito tempo**, com várias técnicas.

### Insider threat (ameaça interna)
Tem acesso legítimo. Subtipos que o PDF lista: funcionário **comprometido** (credencial roubada), **descontente** (*disgruntled*, motivação de vingança), espião/sabotador, **shadow IT** e **não intencional** (erro humano). Por já estar dentro, o insider tem uma superfície de ataque muito maior que a de um atacante externo.

### Shadow IT
Sistemas, apps ou serviços usados **sem aprovação** da TI. Geralmente não há má intenção, mas cria pontos cegos de segurança, sem patch, sem monitoramento e sem conformidade.

### Hackers por "cor do chapéu"
- **White hat (autorizado):** testa sistemas com permissão, como em um pen test.
- **Black hat (não autorizado):** invade com intenção maliciosa, normalmente por dinheiro.
- **Gray hat:** habilidoso, usa métodos de black hat sem permissão, mas com objetivo "do bem".

---

## 4. Motivações (objetivo 2.2)

| Motivação | Descrição | Ator típico |
|---|---|---|
| Ganho financeiro (*financial gain*) | Dinheiro direto ou indireto | Crime organizado |
| Extorsão / chantagem (*blackmail*) | Ameaçar expor ou travar algo | Crime organizado |
| Exfiltração de dados (*data exfiltration*) | Roubar dados | Vários |
| Espionagem (*espionage*) | Obter informação política, militar ou industrial | Estado-nação |
| Guerra (*war*) | Atacar infraestrutura de um adversário | Estado-nação |
| Interrupção de serviço (*service disruption*) | Derrubar sistemas | Hacktivista, estados |
| Filosófica ou política | Defender uma causa | Hacktivista |
| Vingança (*revenge*) | Retaliar uma pessoa ou empresa | Insider descontente |
| Antiético ou "ético" | Expor falhas sem autorização | Gray hat |
| Caos / diversão / curiosidade | Sem objetivo estratégico | Script kiddie |

---

## 5. Como ler uma questão de prova

1. Procure a **palavra-chave**: "causa" aponta para hacktivista; "ferramentas prontas" para script kiddie; "ganho financeiro" para crime organizado; "patrocinado por governo" para estado-nação; "já tem credencial" para insider.
2. Se a pergunta fala em **recursos e sofisticação** altos e **persistência**, pense em APT/estado-nação.
3. Se o usuário **não tinha má intenção**, a resposta é erro humano ou shadow IT.
4. Se há **permissão formal**, é white hat.

### Mini-exercícios

1. Um grupo derruba o site de uma empresa e publica documentos internos como protesto por política ambiental. **Ator:** hacktivista; **motivação:** filosófica/política.
2. Um ex-funcionário apaga dados de servidores após ser demitido. **Ator:** insider descontente; **motivação:** vingança.
3. Um adolescente baixa uma ferramenta de DDoS e a usa em um site de jogos "só para testar". **Ator:** script kiddie; **motivação:** curiosidade.
4. Um adversário mantém acesso à rede de um órgão público por 14 meses, com malware customizado, para roubar documentos. **Ator:** APT / estado-nação; **motivação:** espionagem.
5. Um funcionário envia planilhas para uma conta pessoal de nuvem para trabalhar em casa. **Ator:** insider não intencional / shadow IT.

---

## 6. Vetores de ataque relacionados (visão geral)

Direto (acesso físico) · Mídia removível · E-mail · Mensagens (SMS/IM) · Web e redes sociais · Remoto e sem fio · Cadeia de suprimentos (*supply chain*) · Nuvem · Bluetooth · Credenciais padrão · Portas de serviço abertas.

O PDF também destaca o **zero-click**: o exploit dispara só por receber a mensagem ou ver uma imagem, sem ação do usuário.

---

## 7. Resumo de uma página

- Ator = **quem**; vetor = **por onde**; superfície = **quantos lugares**; motivação = **por quê**.
- Os mais fortes: **estado-nação/APT** e **crime organizado**.
- O mais barulhento e ideológico: **hacktivista**.
- O mais fraco tecnicamente: **script kiddie**.
- O mais perigoso por já estar dentro: **insider**.
- Shadow IT = risco sem má intenção.
