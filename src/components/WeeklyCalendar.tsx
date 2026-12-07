import React, { useMemo, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Colors } from '../theme/colors';
import { useThemeColors } from '../theme/useThemeColors';
import FadeIn from './FadeIn';
import { Child } from '../types/child';
import { Caregiver } from '../types/caregiver';
import { AgendaEvent, ChecklistTemplate } from '../types/routine';
import { addDays, isSameDay } from '../utils/calendarDates';
import { getEventsForDate, tipoCor } from '../utils/calendarEvents';
import { radii } from '../theme/spacing';

interface Props {
  inicioSemana: Date;
  children: Child[];
  events: AgendaEvent[];
  caregivers: Caregiver[];
  checklists: ChecklistTemplate[];
  onRemoveEvento?: (eventId: string) => void;
  onOpenChecklist?: (templateId: string) => void;
}

const DIAS_HEADER = ['DOM.', 'SEG.', 'TER.', 'QUA.', 'QUI.', 'SEX.', 'SÁB.'];
const MAX_ITENS_VISIVEIS = 6;

export default function WeeklyCalendar({
  inicioSemana,
  children,
  events,
  caregivers,
  checklists,
  onRemoveEvento,
  onOpenChecklist,
}: Props) {
  const colors = useThemeColors();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const dias = Array.from({ length: 7 }, (_, i) => addDays(inicioSemana, i));
  const TIPO_COR = tipoCor(colors);
  const hoje = new Date();
  const [selecionado, setSelecionado] = useState<Date>(hoje);

  const itensSelecionado = getEventsForDate(selecionado, children, events, caregivers, checklists);

  return (
    <View style={{ gap: 12 }}>
      <View style={styles.grid}>
        {dias.map((dia, i) => {
          const itens = getEventsForDate(dia, children, events, caregivers, checklists);
          const ehHoje = isSameDay(dia, hoje);
          const ehSelecionado = isSameDay(dia, selecionado);
          const visiveis = itens.slice(0, MAX_ITENS_VISIVEIS);
          const restantes = itens.length - visiveis.length;
          return (
            <Pressable
              key={dia.toISOString()}
              style={[
                styles.celula,
                ehSelecionado && styles.celulaSelecionada,
                ehHoje && !ehSelecionado && styles.celulaHoje,
              ]}
              onPress={() => setSelecionado(dia)}
            >
              <Text style={styles.headerLabel}>{DIAS_HEADER[i]}</Text>
              <View style={ehHoje ? styles.diaNumeroHojeBadge : undefined}>
                <Text style={[styles.diaNumero, ehHoje && styles.diaNumeroHoje]}>
                  {dia.getDate()}
                </Text>
              </View>
              <View style={styles.listaItens}>
                {visiveis.map((item) => (
                  <Text key={item.id} style={styles.itemLinha} numberOfLines={1}>
                    <Text style={{ color: TIPO_COR[item.tipo] }}>● </Text>
                    {item.hora ? `${item.hora} ` : ''}
                    {item.titulo}
                  </Text>
                ))}
                {restantes > 0 && <Text style={styles.maisTexto}>Mais {restantes}</Text>}
              </View>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.detalhe}>
        <Text style={styles.detalheTitulo}>
          {selecionado.getDate()}/{selecionado.getMonth() + 1}
        </Text>
        {itensSelecionado.length === 0 ? (
          <Text style={styles.vazio}>Nada por aqui.</Text>
        ) : (
          itensSelecionado.map((item) => {
            const temChecklist = !!item.checklistTemplateId && !!onOpenChecklist;
            return (
              <FadeIn key={item.id}>
                <Pressable
                  style={[styles.item, { borderLeftColor: TIPO_COR[item.tipo] }]}
                  onPress={
                    temChecklist ? () => onOpenChecklist!(item.checklistTemplateId!) : undefined
                  }
                >
                  <View style={{ flex: 1 }}>
                    <Text style={styles.itemTitulo}>
                      {item.hora ? `${item.hora} · ` : ''}
                      {item.titulo}
                    </Text>
                    {item.subtitulo ? (
                      <Text style={styles.itemSubtitulo}>{item.subtitulo}</Text>
                    ) : null}
                    {temChecklist && <Text style={styles.checklistLink}>ver checklist</Text>}
                  </View>
                  {item.tipo === 'evento' && onRemoveEvento && (
                    <Pressable onPress={() => onRemoveEvento(item.id.replace('evento-', ''))}>
                      <Text style={styles.remove}>remover</Text>
                    </Pressable>
                  )}
                </Pressable>
              </FadeIn>
            );
          })
        )}
      </View>
    </View>
  );
}

function getStyles(colors: Colors) {
  return StyleSheet.create({
  grid: { flexDirection: 'row' },
  celula: {
    flex: 1,
    minHeight: 160,
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 2,
    borderWidth: 0.5,
    borderColor: colors.border,
    gap: 3,
  },
  celulaSelecionada: { backgroundColor: colors.lavandaClaro },
  celulaHoje: { backgroundColor: colors.card },
  headerLabel: {
    // 9px, não 8px: piso de legibilidade do #31 (ux-backlog.md) — verificado
    // no preview que ainda cabe nas 7 colunas de 375px sem quebrar linha.
    fontSize: 9,
    fontWeight: '700',
    color: colors.textMuted,
  },
  diaNumero: { fontSize: 12, color: colors.text },
  diaNumeroHoje: { color: colors.text, fontWeight: '700' },
  diaNumeroHojeBadge: {
    backgroundColor: colors.primary,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listaItens: { gap: 2, width: '100%' },
  itemLinha: { fontSize: 10, color: colors.text },
  maisTexto: { fontSize: 10, color: colors.textMuted },
  detalhe: {
    backgroundColor: colors.card,
    borderRadius: radii.md,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 6,
  },
  detalheTitulo: { fontSize: 13, fontWeight: '700', color: colors.text },
  vazio: { fontSize: 12, color: colors.textMuted },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 3,
    paddingLeft: 8,
    paddingVertical: 2,
  },
  itemTitulo: { fontSize: 13, color: colors.text, fontWeight: '600' },
  itemSubtitulo: { fontSize: 12, color: colors.textMuted },
  remove: { fontSize: 11, color: colors.textMuted },
  checklistLink: { fontSize: 11, color: colors.text, fontWeight: '600', marginTop: 2 },
  });
}
