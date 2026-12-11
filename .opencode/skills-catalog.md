# Catálogo de Skills

> Skills disponíveis no projeto. Atualizar sempre que uma nova skill for instalada/identificada.

| Skill | Caminho | Descrição | Quando usar |
|---|---|---|---|
| `orchestrator` | `~/.config/opencode/skills/orchestrator` | Orquestrador central e gerente de projetos: sprints por setor, roteamento de modelos, failover, `ERRORS_LOG.md` | Pedidos de planejamento, divisão em sprints, subagentes/skills, paralelismo, auditoria |
| `opencode` | built-in | Dúvidas sobre o próprio OpenCode (config, agentes, tools, CLI, SDK) | Qualquer questão sobre OpenCode |
| `report` | built-in | Coleta diagnósticos e publica issue de bug do OpenCode via GitHub CLI | Reportar bug de bug do OpenCode |
| `apple-design` | `.agents/skills/apple-design` (instalada via `npx skills add https://github.com/emilkowalski/skills --skill apple-design`) | UI fluida estilo Apple: springs, gestos, transições interruptíveis, materiais translúcidos, tipografia óptica, reduced-motion, princípios de design | Revisar/criar animação, feedback de interação, navbar translúcida, hover/active de componentes, motion do sistema |

## Skills do projeto

| Skill | Setor | Status |
|---|---|---|
| `skill-front-design` | `front` | **substituída na prática** — o design system está materializado em `front/design-system.md` + `app/css/tokens.css` + `app/css/components.css` (paleta verde/dourado, Montserrat/Open Sans, componentes base). Manter sincronizado com o prompt |
