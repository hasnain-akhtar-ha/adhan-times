import React, { createContext, useState, useEffect, useCallback } from 'react';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LocationContextType, Location as LocationType } from '../types';

export const LocationContext = createContext<LocationContextType | undefined>(undefined);

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [location, setLocationState] = useState<LocationType | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const LOCATION_KEY = '@adhan_location';

  const setLocation = useCallback((newLocation: LocationType) => {
    setLocationState(newLocation);
    AsyncStorage.setItem(LOCATION_KEY, JSON.stringify(newLocation)).catch(err =>
      console.error('Failed to save location:', err)
    );
  }, []);

  const fetchDeviceLocation = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setError('Location permission denied');
        setLoading(false);
        return;
      }

      const currentLocation = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = currentLocation.coords;

      // Reverse geocode to get city/country
      const reverseGeocode = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
      });

      const address = reverseGeocode[0];
      const newLocation: LocationType = {
        latitude,
        longitude,
        city: address?.city || 'Unknown',
        country: address?.country || 'Unknown',
      };

      setLocation(newLocation);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get location');
    } finally {
      setLoading(false);
    }
  }, [setLocation]);

  const loadSavedLocation = useCallback(async () => {
    try {
      const saved = await AsyncStorage.getItem(LOCATION_KEY);
      if (saved) {
        setLocationState(JSON.parse(saved));
      }
    } catch (err) {
      console.error('Failed to load saved location:', err);
    }
  }, []);

  useEffect(() => {
    loadSavedLocation();
  }, [loadSavedLocation]);

  return (
    <LocationContext.Provider value={{ location, loading, error, setLocation, fetchDeviceLocation }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = React.useContext(LocationContext);
  if (!context) {
    throw new Error('useLocation must be used within LocationProvider');
  }
  return context;
}
