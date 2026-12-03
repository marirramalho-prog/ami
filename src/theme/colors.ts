// Paleta oficial da marca Âmi (Contexto/lumi_registro_completo_projeto.docx, seção 7)
const light = {
  lilasSuave: '#CCC3E6',
  azulClaro: '#C8DFF0',
  brancoSuave: '#F5F4F8',
  lavandaClaro: '#DED4EC',
  azulGelo: '#E1EEF7',
  cinzaLilas: '#D1CDDA',

  background: '#F5F4F8',
  primary: '#CCC3E6',
  secondary: '#C8DFF0',
  border: '#D1CDDA',
  card: '#FFFFFF',
  text: '#3A3550',
  // Escurecido de #7A7390 pra passar no mínimo AA (4.5:1) em texto normal — ux-backlog.md #17
  textMuted: '#675F7A',
  // Botão de ação (CTA) — distinto de `primary` (usado em chips/seleções com texto escuro
  // por cima, que continuam claros). Corrige contraste ~2:1 do botão desabilitado
  // (ux-backlog.md #27, auditoria de design 2026-12-02): cor própria, não opacidade.
  ctaPrimary: '#6B5A96',
  ctaPrimaryDisabled: '#C9C2D9',
  onCta: '#FFFFFF',
  onCtaDisabled: '#8F85A8',
  // Borda de campo de formulário — distinta de `border` (cards/divisórias/chips, que
  // continuam com a borda clara). `border` falha contraste de limite de componente
  // (1,56:1, precisa de 3:1) — corrigido só nos campos de texto editável
  // (ux-backlog.md #30, auditoria de design 2026-12-02).
  borderInput: '#9890A6',
} as const;

// Modo escuro — roxos profundos em vez de preto puro, pedido explícito da Mari (ux-backlog.md #14).
// Mantém o mesmo papel de cada token (texto sempre escuro sobre primary/secondary, nunca branco)
// pra não repetir o erro de contraste comum em paletas pastel.
const dark = {
  lilasSuave: '#8B7FC4',
  azulClaro: '#6FA8C9',
  brancoSuave: '#1E1A2E',
  lavandaClaro: '#453D66',
  azulGelo: '#2C3B49',
  cinzaLilas: '#46405E',

  background: '#1E1A2E',
  primary: '#8B7FC4',
  secondary: '#6FA8C9',
  border: '#46405E',
  card: '#2A2440',
  text: '#EDEAF5',
  textMuted: '#A79FBF',
  // Derivado do mesmo roxo do CTA claro, ajustado pro fundo escuro — não vem da
  // auditoria de design (que só mediu o modo claro). Validar com a Mari.
  ctaPrimary: '#8B7FC4',
  ctaPrimaryDisabled: '#4A4166',
  onCta: '#FFFFFF',
  onCtaDisabled: '#9C93B3',
  // Mesma lógica do `borderInput` claro, clareado pro fundo escuro — não vem da
  // auditoria (que só mediu o modo claro). Derivação própria, a validar com a Mari.
  borderInput: '#8982A3',
} as const;

export type Colors = { [K in keyof typeof light]: string };
export const palettes = { light, dark } as const;

// Tom fixo por filho — decision-log.md 2026-12-03. Rotaciona entre os 5 tons
// de marca pela ordem de cadastro (índice no array de children), pra dar
// identificação visual sem inventar cor nova fora do sistema de tokens.
export const childToneKeys: (keyof Colors)[] = [
  'lilasSuave',
  'azulClaro',
  'lavandaClaro',
  'azulGelo',
  'cinzaLilas',
];

export function childToneColor(children: { id: string }[], childId: string, colors: Colors): string {
  const index = Math.max(0, children.findIndex((c) => c.id === childId));
  const key = childToneKeys[index % childToneKeys.length];
  return colors[key];
}
