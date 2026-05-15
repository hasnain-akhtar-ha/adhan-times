import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
  SafeAreaView,
} from 'react-native';
import { usePrayerTimes } from '../context/PrayerTimesContext';
import { useLocation } from '../context/LocationContext';
import PrayerTimeCard from '../components/PrayerTimeCard';
import { colors, spacing, typography, shadows, borderRadius } from '../utils/theme';

export default function HomeScreen() {
  const { location, fetchDeviceLocation, loading: locationLoading } = useLocation();
  const { prayerTimes, date, hijriDate, loading: timesLoading, fetchPrayerTimes, error } =
    usePrayerTimes();
  const [refreshing, setRefreshing] = React.useState(false);

  useEffect(() => {
    if (!location && !locationLoading) {
      fetchDeviceLocation();
    }
  }, [location, locationLoading, fetchDeviceLocation]);

  useEffect(() => {
    if (location) {
      fetchPrayerTimes(location);
    }
  }, [location, fetchPrayerTimes]);

  const handleRefresh = async () => {
    setRefreshing(true);
    if (location) {
      await fetchPrayerTimes(location);
    }
    setRefreshing(false);
  };

  const loading = locationLoading || timesLoading;

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
    >
      {loading && !prayerTimes && (
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" color="#2E7D32" />
          <Text style={styles.loadingText}>Loading prayer times...</Text>
        </View>
      )}

      {error && !prayerTimes && (
        <View style={styles.centerContent}>
          <Text style={styles.errorText}>Error: {error}</Text>
          <Text style={styles.subText}>Pull down to refresh or check settings</Text>
        </View>
      )}

      {prayerTimes && (
        <>
          <View style={styles.headerContainer}>
            <Text style={styles.locationText}>{location?.city || 'Location'}</Text>
            <Text style={styles.dateText}>{date}</Text>
            <Text style={styles.hijriText}>{hijriDate}</Text>
          </View>

          <View style={styles.timingsContainer}>
            <PrayerTimeCard name="Fajr" time={prayerTimes.Fajr} icon="🌙" />
            <PrayerTimeCard name="Sunrise" time={prayerTimes.Sunrise} icon="🌅" />
            <PrayerTimeCard name="Dhuhr" time={prayerTimes.Dhuhr} icon="☀️" />
            <PrayerTimeCard name="Asr" time={prayerTimes.Asr} icon="🌤️" />
            <PrayerTimeCard name="Maghrib" time={prayerTimes.Maghrib} icon="🌆" />
            <PrayerTimeCard name="Isha" time={prayerTimes.Isha} icon="🌙" />
          </View>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 400,
    paddingHorizontal: spacing.lg,
  },
  loadingText: {
    marginTop: spacing.lg,
    ...typography.body1,
    color: colors.text.primary,
  },
  errorText: {
    ...typography.subtitle2,
    color: colors.error,
    textAlign: 'center',
  },
  subText: {
    ...typography.body2,
    color: colors.text.secondary,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  headerContainer: {
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    ...shadows.small,
  },
  locationText: {
    ...typography.heading2,
    color: colors.primary,
    marginBottom: spacing.sm,
  },
  dateText: {
    ...typography.subtitle1,
    color: colors.text.secondary,
    marginBottom: spacing.xs,
  },
  hijriText: {
    ...typography.body2,
    color: colors.text.tertiary,
  },
  timingsContainer: {
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.md,
  },
});
