import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useLocation } from '../context/LocationContext';
import { usePrayerTimes } from '../context/PrayerTimesContext';
import { colors, spacing, typography, shadows, borderRadius } from '../utils/theme';

export default function SettingsScreen() {
  const { location, fetchDeviceLocation, loading } = useLocation();
  const { fetchPrayerTimes } = usePrayerTimes();
  const [latitude, setLatitude] = useState(location?.latitude.toString() || '');
  const [longitude, setLongitude] = useState(location?.longitude.toString() || '');
  const [city, setCity] = useState(location?.city || '');

  const handleUpdateLocation = async () => {
    if (!latitude || !longitude || !city) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    const newLocation = {
      latitude: parseFloat(latitude),
      longitude: parseFloat(longitude),
      city,
      country: location?.country || '',
    };

    try {
      // Save location and fetch new prayer times
      await fetchPrayerTimes(newLocation);
      Alert.alert('Success', 'Location updated successfully');
    } catch (error) {
      Alert.alert('Error', 'Failed to update location');
    }
  };

  const handleDetectLocation = async () => {
    await fetchDeviceLocation();
    Alert.alert('Success', 'Location detected and updated');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Current Location</Text>
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>City:</Text>
          <Text style={styles.infoValue}>{location?.city || 'Not set'}</Text>

          <Text style={styles.infoLabel}>Country:</Text>
          <Text style={styles.infoValue}>{location?.country || 'Not set'}</Text>

          <Text style={styles.infoLabel}>Latitude:</Text>
          <Text style={styles.infoValue}>{location?.latitude.toFixed(4) || 'N/A'}</Text>

          <Text style={styles.infoLabel}>Longitude:</Text>
          <Text style={styles.infoValue}>{location?.longitude.toFixed(4) || 'N/A'}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Auto-Detect Location</Text>
        <TouchableOpacity
          style={[styles.button, styles.primaryButton]}
          onPress={handleDetectLocation}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <Text style={styles.buttonText}>Detect Device Location</Text>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Manual Location Entry</Text>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>City:</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter city name"
            value={city}
            onChangeText={setCity}
            placeholderTextColor="#ccc"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Latitude:</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., 40.7128"
            value={latitude}
            onChangeText={setLatitude}
            keyboardType="decimal-pad"
            placeholderTextColor="#ccc"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Longitude:</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., -74.0060"
            value={longitude}
            onChangeText={setLongitude}
            keyboardType="decimal-pad"
            placeholderTextColor="#ccc"
          />
        </View>

        <TouchableOpacity
          style={[styles.button, styles.successButton]}
          onPress={handleUpdateLocation}
        >
          <Text style={styles.buttonText}>Update Location</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.infoCard}>
          <Text style={styles.infoText}>Adhan Times v0.1.0</Text>
          <Text style={styles.infoSmall}>Islamic prayer timings based on location</Text>
          <Text style={styles.infoSmall} style={{ marginTop: 12 }}>
            Prayer times are calculated using the Aladhan API
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  section: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  sectionTitle: {
    ...typography.subtitle1,
    color: colors.primary,
    marginBottom: spacing.md,
  },
  infoCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.small,
  },
  infoLabel: {
    ...typography.caption,
    color: colors.text.tertiary,
    marginTop: spacing.lg,
    marginBottom: spacing.xs,
  },
  infoValue: {
    ...typography.subtitle2,
    color: colors.text.primary,
  },
  infoText: {
    ...typography.subtitle1,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  infoSmall: {
    ...typography.body2,
    color: colors.text.secondary,
    lineHeight: 20,
  },
  inputGroup: {
    marginBottom: spacing.lg,
  },
  label: {
    ...typography.subtitle2,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  input: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.divider,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    ...typography.body1,
    color: colors.text.primary,
  },
  button: {
    borderRadius: borderRadius.md,
    paddingVertical: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.small,
  },
  primaryButton: {
    backgroundColor: colors.primary,
  },
  successButton: {
    backgroundColor: colors.accent,
  },
  buttonText: {
    color: colors.text.inverse,
    ...typography.subtitle2,
  },
});
