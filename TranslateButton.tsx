import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { TranslationStatus } from '../api/translatePdf';

interface TranslateButtonProps {
  onPress: () => void;
  status: TranslationStatus;
  disabled?: boolean;
}

export default function TranslateButton({ onPress, status, disabled }: TranslateButtonProps) {
  const isLoading = status === 'uploading' || status === 'translating';

  const getButtonText = () => {
    switch (status) {
      case 'uploading':
        return 'Uploading...';
      case 'translating':
        return 'Translating...';
      default:
        return 'Translate & Preserve Layout';
    }
  };

  return (
    <TouchableOpacity
      style={[styles.button, (disabled || isLoading) && styles.disabled]}
      onPress={onPress}
      disabled={disabled || isLoading}
    >
      {isLoading ? (
        <ActivityIndicator color="#fff" size="small" />
      ) : (
        <Ionicons name="language" size={20} color="#fff" />
      )}
      <Text style={styles.buttonText}>{getButtonText()}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6366f1',
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  disabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
