import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { Colors } from '../theme/colors';
import { useThemeColors } from '../theme/useThemeColors';
import { radii } from '../theme/spacing';

interface Props {
  label: string;
  placeholder?: string;
  values: string[];
  onChange: (values: string[]) => void;
}

export default function TagInput({ label, placeholder, values, onChange }: Props) {
  const colors = useThemeColors();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const [draft, setDraft] = useState('');

  function handleAdd() {
    const value = draft.trim();
    if (!value || values.includes(value)) {
      setDraft('');
      return;
    }
    onChange([...values, value]);
    setDraft('');
  }

  function handleRemove(value: string) {
    onChange(values.filter((v) => v !== value));
  }

  return (
    <View style={{ gap: 8 }}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          value={draft}
          onChangeText={setDraft}
          onSubmitEditing={handleAdd}
          returnKeyType="done"
        />
        <Pressable
          style={styles.addButton}
          onPress={handleAdd}
          accessibilityRole="button"
          accessibilityLabel={`Adicionar ${label.toLowerCase()}`}
        >
          <Text style={styles.addButtonText}>+</Text>
        </Pressable>
      </View>
      {values.length > 0 && (
        <View style={styles.tags}>
          {values.map((value) => (
            <Pressable
              key={value}
              style={styles.tag}
              onPress={() => handleRemove(value)}
              accessibilityRole="button"
              accessibilityLabel={`Remover "${value}"`}
            >
              <Text style={styles.tagText}>{value} ×</Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

function getStyles(colors: Colors) {
  return StyleSheet.create({
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.borderInput,
    borderRadius: radii.sm,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: colors.text,
    backgroundColor: colors.brancoSuave,
  },
  addButton: {
    width: 42,
    borderRadius: radii.sm,
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    backgroundColor: colors.lavandaClaro,
    borderRadius: radii.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
    minHeight: 44,
    justifyContent: 'center',
  },
  tagText: {
    color: colors.text,
    fontSize: 13,
  },
  });
}
