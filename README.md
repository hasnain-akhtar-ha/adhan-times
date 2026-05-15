# Adhan Times

An Islamic prayer timings mobile application built with React Native and Expo. Shows accurate Adhan (prayer) times based on your device location.

## Features

- 📍 **Location Detection**: Auto-detect your location using device GPS
- 🕌 **Prayer Times**: Display all six prayer times:
  - Fajr (Dawn)
  - Sunrise
  - Dhuhr (Noon)
  - Asr (Afternoon)
  - Maghrib (Sunset)
  - Isha (Night)
- 📅 **Gregorian & Hijri Dates**: Shows both calendar systems
- ⚙️ **Settings**: Manual location entry with coordinates
- 💾 **Offline Support**: Caches prayer times for offline use
- 🔄 **Auto-Refresh**: Pull to refresh for latest timings

## Requirements

- Node.js 18+
- npm or yarn
- iOS 12.0+ or Android 6.0+
- Expo CLI

## Installation

```bash
# Clone the repository
cd adhan-times

# Install dependencies
npm install
# or
yarn install

# Start the development server
npm start
# or
yarn start

# For iOS
npm run ios

# For Android
npm run android
```

## Project Structure

```
app/
├── components/         # Reusable UI components
├── context/           # React Context for state management
│   ├── LocationContext.tsx
│   └── PrayerTimesContext.tsx
├── screens/           # Screen components
│   ├── HomeScreen.tsx
│   └── SettingsScreen.tsx
├── services/          # API and external services
├── types/             # TypeScript type definitions
└── utils/             # Utility functions
```

## Configuration

### Permissions
- **Location**: Required to fetch prayer times for your location
- **iOS**: Update `Info.plist` with location permission messages
- **Android**: Permissions automatically handled by Expo

### Prayer Calculation Method
The app uses Aladhan API with the ISNA method (method: 2). To change the calculation method:

Edit `app/context/PrayerTimesContext.tsx` and modify the `params.method`:
- 0: Jafari
- 1: Karachi
- 2: ISNA (North America)
- 3: MWL
- 4: Makkah
- 5: Egypt
- 7: Al Jazeera
- 8: Kuwait
- 9: Qatar
- 10: Singapore
- 11: Tunisia
- 12: Turkey
- 13: Dubai
- 14: Jakim Malaysia
- 15: MAJLIS
- 16: SINGAPORE_MAJORITY
- 17: HONG_KONG

## API

### Aladhan API
Free API for Islamic prayer times: https://aladhan.com/api

## Development

### Running Tests
```bash
npm test
```

### Building for Production
```bash
eas build --platform ios
eas build --platform android
```

## Technologies Used

- **React Native**: Cross-platform mobile framework
- **Expo**: Development platform and tools
- **TypeScript**: Type-safe development
- **React Navigation**: Navigation between screens
- **Aladhan API**: Prayer times calculation
- **AsyncStorage**: Local data persistence
- **expo-location**: Device location services

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues or feature requests, please open an issue on GitHub.

## Acknowledgments

- Aladhan.com for providing the prayer times API
- React Native community for excellent documentation
- Expo for simplifying mobile app development
