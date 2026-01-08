import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { TranslationStatus } from '../api/translatePdf';

interface ProgressIndicatorProps {
  status: TranslationStatus;
}

const steps = [
  { key: 'uploading', label: 'Uploading', icon: 'cloud-upload' },
  { key: 'translating', label: 'Translating', icon: 'language' },
  { key: 'completed', label: 'Complete', icon: 'checkmark-circle' },
];

export default function ProgressIndicator({ status }: ProgressIndicatorProps) {
  const getStepStatus = (stepKey: string) => {
    const statusOrder = ['uploading', 'translating', 'completed'];
    const currentIndex = statusOrder.indexOf(status);
    const stepIndex = statusOrder.indexOf(stepKey);
    
    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'active';
    return 'pending';
  };

  return (
    <View style={styles.container}>
      {steps.map((step, index) => {
        const stepStatus = getStepStatus(step.key);
        return (
          <View key={step.key} style={styles.stepContainer}>
            <View style={styles.stepRow}>
              <View style={[
                styles.iconContainer,
                stepStatus === 'completed' && styles.iconCompleted,
                stepStatus === 'active' && styles.iconActive,
              ]}>
                <Ionicons 
                  name={step.icon as any} 
                  size={20} 
                  color={stepStatus === 'pending' ? '#94a3b8' : '#fff'} 
                />
              </View>
              <Text style={[
                styles.label,
                stepStatus === 'active' && styles.labelActive,
                stepStatus === 'completed' && styles.labelCompleted,
              ]}>
                {step.label}
              </Text>
            </View>
            {index < steps.length - 1 && (
              <View style={[
                styles.connector,
                stepStatus === 'completed' && styles.connectorCompleted,
              ]} />
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f8fafc',
    borderRadius: 16,
    padding: 20,
  },
  stepContainer: {
    marginBottom: 8,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconActive: {
    backgroundColor: '#6366f1',
  },
  iconCompleted: {
    backgroundColor: '#10b981',
  },
  label: {
    fontSize: 16,
    color: '#94a3b8',
  },
  labelActive: {
    color: '#6366f1',
    fontWeight: '600',
  },
  labelCompleted: {
    color: '#10b981',
  },
  connector: {
    width: 2,
    height: 20,
    backgroundColor: '#e2e8f0',
    marginLeft: 19,
    marginVertical: 4,
  },
  connectorCompleted: {
    backgroundColor: '#10b981',
  },
});
