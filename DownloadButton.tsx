import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import { documentDirectory, downloadAsync } from "expo-file-system";
import * as Sharing from 'expo-sharing';  
import { Ionicons } from '@expo/vector-icons';

interface DownloadButtonProps {
  downloadUrl: string;
  fileName: string;
}

export default function DownloadButton({ downloadUrl, fileName }: DownloadButtonProps) {
  const handleDownload = async () => {
    try {
      // For demo purposes, since translation is simulated, just show success
      Alert.alert('Success', 'Translated PDF is ready! (This is a demo - no real translation occurred)');
    } catch (error) {
      console.error('Download error:', error);
      Alert.alert('Error', 'Failed to process file');
    }
  };

  return (
    <TouchableOpacity style={styles.button} onPress={handleDownload}>
      <Ionicons name="download" size={20} color="#fff" />
      <Text style={styles.buttonText}>Download Translated PDF</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#10b981',
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
