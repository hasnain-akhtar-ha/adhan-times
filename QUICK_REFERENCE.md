# Adhan Times - Quick Reference

## 🚀 Quick Start (2 minutes)

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run on device
npm run ios      # iOS
npm run android  # Android
```

## 📁 File Map

| File | Purpose |
|------|---------|
| `app.tsx` | App entry point + navigation |
| `app.json` | Expo configuration |
| `package.json` | Dependencies |
| `tsconfig.json` | TypeScript config |
| `app/context/LocationContext.tsx` | GPS + location state |
| `app/context/PrayerTimesContext.tsx` | Prayer times state + API |
| `app/screens/HomeScreen.tsx` | Prayer times display |
| `app/screens/SettingsScreen.tsx` | Location settings |
| `app/components/PrayerTimeCard.tsx` | Prayer card component |
| `app/services/PrayerTimesService.ts` | API wrapper |
| `app/types/index.ts` | TypeScript types |
| `app/utils/theme.ts` | Design tokens |

## 🎯 Main Features

- 🕌 Display 6 prayer times (Fajr, Sunrise, Dhuhr, Asr, Maghrib, Isha)
- 📍 Auto-detect device location or manual entry
- 🔄 Pull-to-refresh prayer times
- 💾 Offline support with smart caching
- 🎨 Professional Islamic-themed design

## 🔑 Key Colors

```typescript
Primary:   #2E7D32 (Islamic Green)
Accent:    #1976d2 (Blue)
Error:     #d32f2f (Red)
Background: #f5f5f5 (Light Gray)
Surface:   #ffffff (White)
```

## 📍 Location Context API

```typescript
import { useLocation } from '../context/LocationContext';

const { location, loading, error, fetchDeviceLocation, setLocation } = useLocation();

// location = { latitude, longitude, city, country }
// fetchDeviceLocation() - Get GPS location
// setLocation(newLocation) - Manual location
```

## 🕌 Prayer Times Context API

```typescript
import { usePrayerTimes } from '../context/PrayerTimesContext';

const { prayerTimes, date, hijriDate, loading, error, fetchPrayerTimes } = usePrayerTimes();

// prayerTimes = { Fajr, Sunrise, Dhuhr, Asr, Maghrib, Isha, ... }
// fetchPrayerTimes(location) - Fetch from API with caching
```

## 🎨 Theme Usage

```typescript
import { colors, spacing, typography, shadows, borderRadius } from '../utils/theme';

// Colors
colors.primary         // #2E7D32
colors.accent          // #1976d2
colors.background      // #f5f5f5
colors.text.primary    // #212121
colors.text.secondary  // #666666

// Spacing
spacing.sm  // 8px
spacing.md  // 12px
spacing.lg  // 16px
spacing.xl  // 20px

// Typography
typography.heading1    // 32px Bold
typography.heading2    // 28px Bold
typography.body1       // 16px Regular
typography.caption     // 12px Regular

// Shadows
shadows.small          // Subtle shadow
shadows.medium         // Medium shadow
shadows.large          // Large shadow

// Border Radius
borderRadius.md        // 8px
borderRadius.lg        // 12px
borderRadius.xl        // 16px
```

## 🌐 API Integration

```typescript
import { PrayerTimesService } from '../services/PrayerTimesService';

const response = await PrayerTimesService.fetchPrayerTimes(location, 2);
// method: 2 = ISNA (North America default)
// Returns: { code, status, data: { timings, date, ... } }
```

## 💾 Caching

```typescript
// Automatic caching
// - Cache checked before API call
// - 24-hour expiry
// - Location-specific cache keys
// - Fallback to expired cache on network error

// Example cache key: @adhan_prayer_times_cache_40.71_-74.01
```

## 🧪 Testing

**Manual Test (10 scenarios):**
```bash
1. Initial launch → Allow location permission
2. Prayer times display → Wait for API response
3. Pull to refresh → Should update times
4. Settings location → Display current location
5. Auto-detect → Click button and verify
6. Manual entry → Enter coordinates
7. Offline mode → Disable internet
8. Tab navigation → Switch between tabs
9. Visual design → Check colors/spacing
10. Error handling → Test network errors
```

## 📚 Documentation

| File | Content |
|------|---------|
| `README.md` | User guide + setup |
| `TESTING.md` | Testing guide + scenarios |
| `DEVELOPMENT.md` | Dev patterns + architecture |
| `PROJECT_SUMMARY.md` | Stats + achievements |
| `QUICK_REFERENCE.md` | This file |

## 🔧 Common Tasks

### Add New Screen
1. Create `app/screens/NewScreen.tsx`
2. Add to navigation in `app.tsx`
3. Use context hooks for state

### Add Component
1. Create `app/components/NewComponent.tsx`
2. Import theme tokens
3. Use context if needed

### Update Theme
1. Edit `app/utils/theme.ts`
2. Add new colors/spacing/typography
3. Use in StyleSheet

### Debug State
```typescript
// Log context values
const { location, loading } = useLocation();
console.log('Location:', location);

// Check AsyncStorage
AsyncStorage.getItem('@adhan_prayer_times_cache_*');

// View DevTools
npm start → Press 'd'
```

## ⚙️ Configuration

### Change Calculation Method
Edit `app/context/PrayerTimesContext.tsx`:
```typescript
const response = await PrayerTimesService.fetchPrayerTimes(location, 3);
// 3 = MWL method (see DEVELOPMENT.md for full list)
```

### Update Cache Duration
Edit `app/context/PrayerTimesContext.tsx`:
```typescript
const CACHE_EXPIRY_HOURS = 24;  // Change to desired hours
```

### Customize Colors
Edit `app/utils/theme.ts`:
```typescript
const colors = {
  primary: '#2E7D32',  // Change Islamic green
  // ... other colors
};
```

## 🚀 Deployment

```bash
# Setup
eas login
eas build:configure

# Build
eas build --platform ios --auto-submit
eas build --platform android --auto-submit

# Version bump
# 1. Update app.json: "version": "0.2.0"
# 2. Update package.json: "version": "0.2.0"
# 3. Tag: git tag v0.2.0 && git push origin v0.2.0
```

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| "Location permission denied" | Grant in Settings |
| "API call failing" | Check internet, try refresh |
| Prayer times not updating | Check if location changed |
| App crashes | Clear app data, reinstall |
| Slow performance | Check device storage |

## 📊 Project Stats

```
Total Code: 833 lines
TypeScript: 8 files
Components: 2
Contexts: 2
Services: 1
Commits: 5
Documentation: 4 files
```

## 💡 Tips & Tricks

```typescript
// Access location anywhere
const { location } = useLocation();

// Trigger prayer time refresh
const { fetchPrayerTimes } = usePrayerTimes();
if (location) fetchPrayerTimes(location);

// Force cache clear
AsyncStorage.clear();

// Check cache validity
const cached = await AsyncStorage.getItem('@adhan_prayer_times_cache_*');
const data = JSON.parse(cached);
const ageHours = (Date.now() - data.timestamp) / (1000 * 60 * 60);
```

## 📱 Device Requirements

- **iOS**: 12.0+
- **Android**: 6.0+ (API 23+)
- **Internet**: For initial API call
- **GPS**: For location detection

## 🎓 Learning Resources

- React Native Docs: https://reactnative.dev
- Expo Docs: https://docs.expo.dev
- React Hooks: https://react.dev/reference/react
- TypeScript: https://www.typescriptlang.org/docs
- Aladhan API: https://aladhan.com/api

---

**Last Updated:** May 15, 2026 | **Version:** 0.1.0 | **Status:** ✅ Ready
