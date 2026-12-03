# Design System — Âmi

**Status: formalizado (2026-12-03).** Paleta, tipografia, espaçamento e raios agora têm tokens compartilhados (`src/theme/colors.ts`, `typography.ts`, `spacing.ts`), e as 10 telas + `ChipSelector.tsx` já foram migradas pra usá-los onde o valor batia exatamente (`ux-backlog.md` #16). Componentes (Button, Card, Chip) ainda não são compartilhados no código do app — só existem como referência no Design System artifact do claude.ai.

## Paleta de cores (oficial, confirmada)

Fonte: `src/theme/colors.ts`, que cita `lumi_registro_completo_projeto.docx` seção 7 — já batem exatamente.

| Nome | Hex | Uso no código |
|---|---|---|
| Lilás suave | `#CCC3E6` | `primary` |
| Azul claro | `#C8DFF0` | `secondary` |
| Branco suave | `#F5F4F8` | `background` |
| Lavanda claro | `#DED4EC` | — |
| Azul gelo | `#E1EEF7` | — |
| Cinza lilás | `#D1CDDA` | `border` |
| — | `#3A3550` | `text` |
| — | `#675F7A` | `textMuted` (escurecido de `#7A7390` em 2026-11-11 — `ux-backlog.md` #17, contraste AA) |
| — | `#FFFFFF` | `card` |
| — | `#6B5A96` | `ctaPrimary` (botões de ação — `ux-backlog.md` #27, 2026-12-03) |
| — | `#FFFFFF` | `onCta` (texto sobre `ctaPrimary`) |
| — | `#C9C2D9` | `ctaPrimaryDisabled` |
| — | `#8F85A8` | `onCtaDisabled` |
| — | `#9890A6` | `borderInput` (borda de campo de formulário — `ux-backlog.md` #30, 2026-12-03) |

`text`, `textMuted`, `card`, `ctaPrimary` e os tokens `onCta*` não vêm do documento de marca — foram definidos direto no código (decisão de implementação, não de marca). `ctaPrimary` é **distinto** de `primary`: `primary` continua o lilás claro usado em chips/seleções e bolinhas de calendário (texto escuro por cima); `ctaPrimary` é só pros botões de ação principal (texto branco por cima) — ver `ux-backlog.md` #27 pro porquê da separação. Pelo mesmo motivo, `borderInput` é **distinto** de `border`: `border` continua a borda clara usada em cards/divisórias/chips/calendário; `borderInput` é só pra borda de campo de texto editável (`TextInput`), que precisa de mais contraste (3:1, limite de componente) do que uma divisória decorativa.

## Tipografia

`src/theme/typography.ts`: `title` (24px, Fraunces 600 SemiBold — aprovado em 2026-11-12), `label` (13px/600), `body` (15px/400), `caption` (12px/400). As 10 telas já usam `typography.title` pros títulos; `label`/`caption` migrados onde o valor batia exatamente (nem todo texto 13px/12px no código usa esses estilos — alguns são combinações parciais que não batiam 100% com o token, documentado caso a caso nos commits da migração).

## Espaçamento e raios

`src/theme/spacing.ts`: `spacing` (`xs`:4, `sm`:8, `md`:16, `lg`:24, `xl`:32) e `radii` (`sm`:10 — botões/inputs, `md`:14 — cards de item, `lg`:16 — cards grandes, `pill`:20 — chips, adicionado em 2026-12-03). Migrados nas 10 telas + `ChipSelector.tsx` onde o valor batia exatamente. Valores sem token correspondente (ex: `gap:10`, `padding:14` de alguns cards, `borderRadius:12/21`) seguem soltos de propósito — não inventamos token novo além do `radii.pill`.

## Componentes

Lista completa em `screen-inventory.md`. Existem componentes reutilizáveis (`DateFields`, `ChipSelector`, `TagInput`, etc.), mas ainda não verificado se o mesmo padrão visual (ex: como um input de data se parece) é realmente idêntico onde deveria ser — fica para a skill `design-system-b2c` na auditoria.

## Identidade de marca (confirmada, de `lumi_registro_completo_projeto.docx`)

- Paleta "clara e suave — feminina sem ser 'princesa de conto', leve e acolhedora".
- Mascote: fada madrinha adulta elegante (não infantilizada) — "menos fantasia, mais mulher real".
- Sistema de logo: o ponto do "i" em "lumi"/"âmi" vira um brilho (referência à varinha).
- Ícone oficial da mascote já existe em `assets/mascote/avatar-circular-bust.png` e já é usado no chat (`RootNavigator.tsx`).

## Estados de loading, erro, vazio, responsividade, animações

Não levantados ainda neste documento — pendente, a levantar na auditoria (Fase 8) tela por tela.
