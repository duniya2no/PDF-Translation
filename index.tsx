import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  StatusBar,
} from 'react-native';

import FilePicker from "../src/components/FilePicker";
import LanguageSelector from "../src/components/LanguageSelector";
import TranslateButton from "../src/components/TranslateButton";
import DownloadButton from "../src/components/DownloadButton";
import ProgressIndicator from "../src/components/ProgressIndicator";
import ErrorMessage from "../src/components/ErrorMessage";

import {
  translatePdf,
  type LanguageCode,
  type TranslationStatus,
} from "../src/api/translatePdf";

// ✅ FIX: Type must be declared OUTSIDE the component
type PickedFile = {
  uri: string;
  name: string;
  size: number;
};

export default function Index() {
  const [selectedFile, setSelectedFile] = useState<PickedFile | null>(null);
  const [targetLanguage, setTargetLanguage] = useState<LanguageCode>('es');
  const [status, setStatus] = useState<TranslationStatus>('idle');
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isProcessing = status === 'uploading' || status === 'translating';

  const handleTranslate = async () => {
    if (!selectedFile) return;

    setError(null);
    setStatus('uploading');

    // simulate upload
    await new Promise(resolve => setTimeout(resolve, 1500));

    setStatus('translating');

    const result = await translatePdf(
      selectedFile.uri,
      selectedFile.name,
      targetLanguage
    );

    if (result.success && result.downloadUrl) {
      setStatus('completed');
      setDownloadUrl(result.downloadUrl);
    } else {
      setStatus('error');
      setError(result.error || "Translation failed");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0f" />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>📄</Text>
          </View>

          <Text style={styles.title}>PDF Layout</Text>
          <Text style={styles.subtitle}>Translator</Text>

          <Text style={styles.description}>
            Translate your PDF documents while preserving the original formatting
          </Text>

          {/* Feature badges */}
          <View style={styles.badges}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>📐 Preserves layout</Text>
            </View>

            <View style={styles.badge}>
              <Text style={styles.badgeText}>✨ AI-powered</Text>
            </View>

            <View style={styles.badge}>
              <Text style={styles.badgeText}>⚡ Fast processing</Text>
            </View>
          </View>
        </View>

        {/* Main Card */}
        <View style={styles.card}>
          
          <FilePicker
            selectedFile={selectedFile}
            onFileSelect={setSelectedFile}
            onClearFile={() => {
              setSelectedFile(null);
              setStatus('idle');
              setError(null);
            }}
            disabled={isProcessing}
          />

          <LanguageSelector
            value={targetLanguage}
            onChange={setTargetLanguage}
            disabled={isProcessing}
          />

          {/* Progress steps */}
          {(status === 'uploading' ||
            status === 'translating' ||
            status === 'completed') && (
              <ProgressIndicator status={status} />
          )}

          {/* Error message */}
          {status === 'error' && error && (
            <ErrorMessage
              message={error}
              onRetry={() => {
                setStatus('idle');
                setError(null);
              }}
            />
          )}

          {/* Download button after success */}
          {status === 'completed' && downloadUrl && (
            <DownloadButton
              downloadUrl={downloadUrl}
              fileName={`translated_${selectedFile?.name}`}
            />
          )}

          {/* Translate button */}
          {status !== 'completed' && status !== 'error' && (
            <TranslateButton
              onPress={handleTranslate}
              status={status}
              disabled={!selectedFile}
            />
          )}
        </View>

        {/* Footer */}
        <Text style={styles.footer}>
          Your files are processed securely and never stored.
        </Text>

      </ScrollView>
    </SafeAreaView>
  );
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0f' },
  scrollContent: { padding: 20, alignItems: 'center' },

  header: { alignItems: 'center', marginBottom: 24 },

  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 16,
    backgroundColor: 'rgba(139,92,246,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },

  icon: { fontSize: 36 },

  title: { fontSize: 36, fontWeight: 'bold', color: '#a78bfa' },
  subtitle: { fontSize: 36, fontWeight: 'bold', color: '#fff', marginBottom: 12 },

  description: {
    fontSize: 16,
    color: '#9ca3af',
    textAlign: 'center',
    maxWidth: 300,
  },

  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
  },

  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },

  badgeText: { color: '#9ca3af', fontSize: 13 },

  card: {
    width: '100%',
    maxWidth: 500,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },

  footer: {
    marginTop: 24,
    fontSize: 13,
    color: '#6b7280',
    textAlign: 'center',
  },
});
