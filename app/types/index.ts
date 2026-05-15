export interface Location {
  latitude: number;
  longitude: number;
  city: string;
  country: string;
}

export interface PrayerTimes {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
  Imsak: string;
  Midnight: string;
}

export interface PrayerTimesResponse {
  code: number;
  status: string;
  data: {
    timings: PrayerTimes;
    date: {
      readable: string;
      timestamp: string;
      hijri: {
        date: string;
        month: {
          number: number;
          en: string;
          ar: string;
        };
        year: string;
      };
    };
  };
}

export interface LocationContextType {
  location: Location | null;
  loading: boolean;
  error: string | null;
  setLocation: (location: Location) => void;
  fetchDeviceLocation: () => Promise<void>;
}

export interface PrayerTimesContextType {
  prayerTimes: PrayerTimes | null;
  date: string | null;
  hijriDate: string | null;
  loading: boolean;
  error: string | null;
  fetchPrayerTimes: (location: Location) => Promise<void>;
}
