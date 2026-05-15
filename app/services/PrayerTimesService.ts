import axios from 'axios';
import { PrayerTimesResponse } from '../types';
import { Location } from '../types';

const ALADHAN_API = 'https://api.aladhan.com/v1/timings';

export class PrayerTimesService {
  static async fetchPrayerTimes(location: Location, method: number = 2): Promise<PrayerTimesResponse> {
    try {
      const timestamp = Math.floor(Date.now() / 1000);
      const params = {
        latitude: location.latitude,
        longitude: location.longitude,
        timestamp,
        method,
      };

      const response = await axios.get<PrayerTimesResponse>(ALADHAN_API, { 
        params,
        timeout: 10000,
      });

      if (response.status !== 200 || !response.data.data) {
        throw new Error('Invalid response from prayer times API');
      }

      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.code === 'ECONNABORTED') {
          throw new Error('Request timeout - check your internet connection');
        }
        if (error.response?.status === 404) {
          throw new Error('Invalid coordinates provided');
        }
        if (error.response?.status === 429) {
          throw new Error('API rate limit exceeded - please try again later');
        }
      }
      throw error instanceof Error ? error : new Error('Failed to fetch prayer times');
    }
  }
}
