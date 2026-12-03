import React, { useMemo } from 'react';
import { View, Text, Pressable, TextInput, StyleSheet } from 'react-native';
import { Colors } from '../theme/colors';
import { useThemeColors } from '../theme/useThemeColors';
import { spacing, radii } from '../theme/spacing';
import { typography } from '../theme/typography';

interface Props {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  allowCustom?: boolean;
  customPlaceholder?: string;
}

export default function ChipSelector({
  label,
  options,
  value,
  onChange,
  allowCustom,
  customPlaceholder,
}: Props) {
  const colors = useThemeColors();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const isCustomValue = value !== '' && !options.includes(value);

  return (
    <View style={{ gap: spacing.sm }}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.row}>
        {options.map((option) => {
          const selected = value === option;
          return (
            <Pressable
              key={option}
              style={[styles.chip, selected && styles.chipSelected]}
              onPress={() => onChange(selected ? '' : option)}
            >
              <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                {option}
              </Text>
            </Pressable>
          );
        })}
      </View>
      {allowCustom && (
        <TextInput
          style={styles.input}
          placeholder={customPlaceholder || 'Ou digite o seu'}
          placeholderTextColor={colors.textMuted}
          value={isCustomValue ? value : ''}
          onChangeText={onChange}
        />
      )}
    </View>
  );
}

function getStyles(colors: Colors) {
  return StyleSheet.create({
  label: { ...typography.label, color: colors.text },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
    minHeight: 44,
    justifyContent: 'center',
    backgroundColor: colors.brancoSuave,
  },
  chipSelected: { backgroundColor: colors.secondary, borderColor: colors.secondary },
  chipText: { fontSize: typography.label.fontSize, color: colors.textMuted },
  chipTextSelected: { color: colors.text, fontWeight: typography.label.fontWeight },
  input: {
    borderWidth: 1,
    borderColor: colors.borderInput,
    borderRadius: radii.sm,
    paddingHorizontal: 12,
    paddingVertical: 8,
    color: colors.text,
    backgroundColor: colors.brancoSuave,
    fontSize: typography.label.fontSize,
  },
  });
}
