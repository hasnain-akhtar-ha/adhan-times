import React, { createContext, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PrayerTimesContextType, PrayerTimes, Location } from '../types';
import { PrayerTimesService } from '../services/PrayerTimesService';

export const PrayerTimesContext = createContext<PrayerTimesContextType | undefined>(undefined);

export function PrayerTimesProvider({ children }: { children: React.ReactNode }) {
  const [prayerTimes, setPrayerTimesState] = useState<PrayerTimes | null>(null);
  const [date, setDate] = useState<string | null>(null);
  const [hijriDate, setHijriDate] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const PRAYER_CACHE_KEY = '@adhan_prayer_times_cache';
  const CACHE_EXPIRY_HOURS = 24;

  const getCacheKey = (location: Location) => {
    return `${PRAYER_CACHE_KEY}_${location.latitude.toFixed(2)}_${location.longitude.toFixed(2)}`;
  };

  const isCacheValid = (cacheTimestamp: number): boolean => {
    const now = Date.now();
    const ageInHours = (now - cacheTimestamp) / (1000 * 60 * 60);
    return ageInHours < CACHE_EXPIRY_HOURS;
  };

  const fetchPrayerTimes = useCallback(async (location: Location) => {
    try {
      setLoading(true);
      setError(null);

      const cacheKey = getCacheKey(location);

      // Check cache first
      try {
        const cached = await AsyncStorage.getItem(cacheKey);
        if (cached) {
          const { timings, date: cachedDate, hijriDate: cachedHijri, timestamp } = JSON.parse(cached);
          if (isCacheValid(timestamp)) {
            setPrayerTimesState(timings);
            setDate(cachedDate);
            setHijriDate(cachedHijri);
            setLoading(false);
            return;
          }
        }
      } catch (cacheErr) {
        console.warn('Cache check failed:', cacheErr);
      }

      const timestamp = Math.floor(Date.now() / 1000);
      const params = {
        latitude: location.latitude,
        longitude: location.longitude,
        timestamp,
        method: 2, // Isna method (commonly used in North America)
      };

      const response = await PrayerTimesService.fetchPrayerTimes(location, 2);

      if (response.data) {
        const timings = response.data.timings;
        const dateStr = response.data.date.readable;
        const hijri = response.data.date.hijri.date;

        setPrayerTimesState(timings);
        setDate(dateStr);
        setHijriDate(hijri);

        // Cache the prayer times with timestamp
        await AsyncStorage.setItem(
          cacheKey,
          JSON.stringify({ 
            timings, 
            date: dateStr, 
            hijriDate: hijri, 
            timestamp: Date.now(),
            latitude: location.latitude,
            longitude: location.longitude
          })
        ).catch(err => console.error('Cache save failed:', err));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch prayer times');
      
      // Try to load from cache even if expired
      try {
        const cacheKey = getCacheKey(location);
        const cached = await AsyncStorage.getItem(cacheKey);
        if (cached) {
          const { timings, date: cachedDate, hijriDate: cachedHijri } = JSON.parse(cached);
          setPrayerTimesState(timings);
          setDate(cachedDate);
          setHijriDate(cachedHijri);
        }
      } catch (cacheErr) {
        console.error('Cache load failed:', cacheErr);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <PrayerTimesContext.Provider
      value={{ prayerTimes, date, hijriDate, loading, error, fetchPrayerTimes }}
    >
      {children}
    </PrayerTimesContext.Provider>
  );
}

export function usePrayerTimes() {
  const context = React.useContext(PrayerTimesContext);
  if (!context) {
    throw new Error('usePrayerTimes must be used within PrayerTimesProvider');
  }
  return context;
}
