import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { Ionicons } from '@expo/vector-icons';

interface FilePickerProps {
  onFileSelect: (file: { uri: string; name: string; size: number }) => void;
  selectedFile: { uri: string; name: string; size: number } | null;
  onClearFile: () => void;
  disabled?: boolean;
}

export default function FilePicker({ onFileSelect, selectedFile, onClearFile, disabled }: FilePickerProps) {
  const pickDocument = async () => {
    if (disabled) return;

    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/pdf',
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets[0]) {
        const file = result.assets[0];
        onFileSelect({
          uri: file.uri,
          name: file.name,
          size: file.size || 0,
        });
      }
    } catch (error) {
      console.error('Error picking document:', error);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (selectedFile) {
    return (
      <View style={styles.selectedContainer}>
        <View style={styles.fileInfo}>
          <View style={styles.iconContainer}>
            <Ionicons name="document-text" size={24} color="#6366f1" />
          </View>
          <View style={styles.fileDetails}>
            <Text style={styles.fileName} numberOfLines={1}>{selectedFile.name}</Text>
            <Text style={styles.fileSize}>{formatFileSize(selectedFile.size)}</Text>
          </View>
          <TouchableOpacity onPress={onClearFile} disabled={disabled} style={styles.clearButton}>
            <Ionicons name="close-circle" size={24} color="#ef4444" />
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <TouchableOpacity 
      style={[styles.uploadContainer, disabled && styles.disabled]} 
      onPress={pickDocument}
      disabled={disabled}
    >
      <View style={styles.uploadIcon}>
        <Ionicons name="cloud-upload-outline" size={48} color="#6366f1" />
      </View>
      <Text style={styles.uploadTitle}>Upload PDF Document</Text>
      <Text style={styles.uploadSubtitle}>Tap to select a PDF file</Text>
      <View style={styles.badge}>
        <Ionicons name="document" size={14} color="#6366f1" />
        <Text style={styles.badgeText}>PDF only • Max 20MB</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  uploadContainer: {
    backgroundColor: '#f8fafc',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    borderStyle: 'dashed',
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
  uploadIcon: {
    marginBottom: 16,
  },
  uploadTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 4,
  },
  uploadSubtitle: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 16,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eef2ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  badgeText: {
    fontSize: 12,
    color: '#6366f1',
    fontWeight: '500',
  },
  selectedContainer: {
    backgroundColor: '#f8fafc',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 16,
  },
  fileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#eef2ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fileDetails: {
    flex: 1,
  },
  fileName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  fileSize: {
    fontSize: 14,
    color: '#64748b',
  },
  clearButton: {
    padding: 4,
  },
});
