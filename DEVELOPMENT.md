# Development Guide - Adhan Times App

## Project Architecture

```
app/
├── components/              # Reusable UI components
│   └── PrayerTimeCard.tsx   # Prayer time card display
├── context/                 # React Context for state management
│   ├── LocationContext.tsx  # Location state (GPS + manual)
│   └── PrayerTimesContext.tsx  # Prayer times state
├── screens/                 # Screen components
│   ├── HomeScreen.tsx       # Main prayer times display
│   └── SettingsScreen.tsx   # Location settings
├── services/                # API and external services
│   └── PrayerTimesService.ts   # Aladhan API wrapper
├── types/                   # TypeScript type definitions
│   └── index.ts            # App types
└── utils/                   # Utility functions
    └── theme.ts            # Design tokens (colors, spacing, typography)
```

## State Management Flow

```
App.tsx (Root)
├── LocationProvider
│   └── LocationContext
│       ├── useLocation() in HomeScreen
│       └── useLocation() in SettingsScreen
└── PrayerTimesProvider
    └── PrayerTimesContext
        ├── usePrayerTimes() in HomeScreen
        └── usePrayerTimes() in SettingsScreen
```

### Location Flow
1. User grants permission or manually enters location
2. LocationContext stores location and persists to AsyncStorage
3. Location updates trigger PrayerTimesContext fetch
4. Prayer times cached per location

### Prayer Times Flow
1. PrayerTimesService calls Aladhan API with coordinates
2. Response cached in AsyncStorage with timestamp
3. Cache checked before API call (24-hour expiry)
4. Network errors fall back to expired cache if available

## Development Workflow

### Adding a New Screen

1. Create component in `app/screens/`
```typescript
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function NewScreen() {
  return (
    <View style={styles.container}>
      <Text>New Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
```

2. Add to navigation in `app.tsx`:
```typescript
<Tab.Screen
  name="NewScreen"
  component={NewScreen}
  options={{ title: 'New Screen' }}
/>
```

### Adding a New Component

1. Create in `app/components/`:
```typescript
import { colors, typography, spacing } from '../utils/theme';

interface Props {
  // Props
}

export default function MyComponent(props: Props) {
  // Implementation
}
```

2. Use theme tokens for styling (never hardcode colors)

### Using Context

**Read Context:**
```typescript
import { useLocation } from '../context/LocationContext';
import { usePrayerTimes } from '../context/PrayerTimesContext';

export default function MyScreen() {
  const { location, loading } = useLocation();
  const { prayerTimes, date } = usePrayerTimes();
  
  return <View>{/* ... */}</View>;
}
```

**Update Context:**
```typescript
const { setLocation } = useLocation();

const handleLocationChange = (newLoc) => {
  setLocation(newLoc);
};
```

### Making API Calls

Use the PrayerTimesService:
```typescript
import { PrayerTimesService } from '../services/PrayerTimesService';

const response = await PrayerTimesService.fetchPrayerTimes(location, 2);
const { timings, date } = response.data;
```

To handle calculation methods:
```typescript
// Different calculation methods
const methods = {
  0: 'Jafari',
  1: 'Karachi',
  2: 'ISNA (North America)',
  3: 'MWL',
  4: 'Makkah',
  // ... see PrayerTimesService.ts
};

await PrayerTimesService.fetchPrayerTimes(location, 3); // MWL method
```

## Styling Guide

### Using Theme Tokens

```typescript
import { colors, spacing, typography, shadows, borderRadius } from '../utils/theme';

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  heading: {
    ...typography.heading1,
    color: colors.primary,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    ...shadows.medium,
  },
});
```

### Color Palette

```typescript
colors = {
  primary: '#2E7D32',        // Main green (Islamic)
  primaryDark: '#1B5E20',    // Darker green
  primaryLight: '#4CAF50',   // Lighter green
  accent: '#1976d2',         // Blue for secondary actions
  background: '#f5f5f5',     // Light gray background
  surface: '#ffffff',        // White cards/surfaces
  error: '#d32f2f',          // Red for errors
  text: {
    primary: '#212121',      // Main text
    secondary: '#666666',    // Secondary text
    tertiary: '#999999',     // Tertiary text
    inverse: '#ffffff',      // Text on dark background
  },
};
```

### Spacing Scale

```typescript
spacing = {
  xs: 4,      // Tiny gaps
  sm: 8,      // Small gaps
  md: 12,     // Medium gaps
  lg: 16,     // Large gaps
  xl: 20,     // Extra large
  xxl: 24,    // Double extra large
  xxxl: 32,   // Triple extra large
};
```

### Typography Scale

- `heading1`: 32px, Bold (page titles)
- `heading2`: 28px, Bold (section titles)
- `heading3`: 24px, SemiBold (subsection titles)
- `subtitle1`: 18px, SemiBold
- `subtitle2`: 16px, SemiBold
- `body1`: 16px, Regular (main content)
- `body2`: 14px, Regular (secondary content)
- `caption`: 12px, Regular (small text)
- `overline`: 12px, Bold (labels)

## Debugging

### Expo DevTools

```bash
npm start
# Press 'd' to open DevTools in browser
```

### Console Logging
```typescript
console.log('Debug:', variable);
console.warn('Warning:', message);
console.error('Error:', error);
```

### React Navigation Debugging
```typescript
// In app.tsx
<NavigationContainer
  onStateChange={(state) => console.log('Navigation state:', state)}
>
```

### AsyncStorage Debugging
```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

// View all stored data
AsyncStorage.getAllKeys((err, keys) => {
  AsyncStorage.multiGet(keys, (err, stores) => {
    console.log('AsyncStorage:', stores);
  });
});

// Clear all data
AsyncStorage.clear();
```

## Performance Optimization

### Memoization
```typescript
import { useCallback, useMemo } from 'react';

// Memoize expensive calculations
const expensiveValue = useMemo(() => {
  return complexCalculation(data);
}, [data]);

// Memoize callbacks
const handlePress = useCallback(() => {
  doSomething();
}, []);
```

### Rendering Optimization
```typescript
// Use FlatList for long lists instead of ScrollView
import { FlatList } from 'react-native';

<FlatList
  data={items}
  renderItem={({ item }) => <Item {...item} />}
  keyExtractor={(item) => item.id}
/>
```

## Testing

### Unit Tests
```typescript
// app/__tests__/services/PrayerTimesService.test.ts
import { PrayerTimesService } from '../../services/PrayerTimesService';

describe('PrayerTimesService', () => {
  it('should fetch prayer times', async () => {
    const location = { latitude: 40.7128, longitude: -74.0060, city: 'NYC', country: 'USA' };
    const response = await PrayerTimesService.fetchPrayerTimes(location);
    
    expect(response.status).toBe('OK');
    expect(response.data.timings.Fajr).toBeDefined();
  });
});
```

### Component Tests
```typescript
import { render } from '@testing-library/react-native';
import PrayerTimeCard from '../../components/PrayerTimeCard';

describe('PrayerTimeCard', () => {
  it('should render prayer time', () => {
    const { getByText } = render(
      <PrayerTimeCard name="Fajr" time="05:30" icon="🌙" />
    );
    
    expect(getByText('Fajr')).toBeTruthy();
    expect(getByText('05:30')).toBeTruthy();
  });
});
```

## Building for Production

### iOS
```bash
eas build --platform ios
# or
eas build --platform ios --auto-submit
```

### Android
```bash
eas build --platform android
# or
eas build --platform android --auto-submit
```

### Setup EAS
```bash
# First time setup
eas login
eas build:configure
```

## Deployment

1. **Update Version:**
   - Edit `app.json`: `"version": "0.2.0"`
   - Edit `package.json`: `"version": "0.2.0"`

2. **Build & Sign:**
   ```bash
   eas build --platform ios --auto-submit
   eas build --platform android --auto-submit
   ```

3. **Submit to Stores:**
   - iOS: Auto-submitted via EAS
   - Android: Submit manually from Play Store console

4. **Tag Release:**
   ```bash
   git tag v0.2.0
   git push origin v0.2.0
   ```

## Future Enhancements

- [ ] Notifications for prayer times
- [ ] Qibla direction indicator
- [ ] Islamic calendar view
- [ ] Multiple prayer calculation methods
- [ ] Dark mode support
- [ ] Bookmark favorite locations
- [ ] Prayer time sounds/call to prayer
- [ ] Widget support
- [ ] Apple Watch support
