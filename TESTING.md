# Testing Guide - Adhan Times App

## Pre-Testing Checklist

- [ ] Node.js 18+ installed
- [ ] npm or yarn available
- [ ] Expo CLI installed (`npm install -g expo-cli`)
- [ ] Physical device or emulator (iOS/Android)
- [ ] Internet connection (for API calls)

## Installation & Setup

```bash
# Install dependencies
npm install
# or
yarn install

# Verify installation
npm list

# Check for TypeScript errors
npx tsc --noEmit
```

## Running the App

### Development Mode
```bash
# Start Expo development server
npm start
# or
yarn start
```

### On iOS
```bash
npm run ios
# or scan QR code with Expo Go app
```

### On Android
```bash
npm run android
# or scan QR code with Expo Go app
```

## Manual Testing Scenarios

### 1. Initial Launch
- **Expected:** App requests location permission
- **Test:** Allow/Deny and verify behavior
- **Result:** ✅ Should auto-detect location or show permission denied message

### 2. Home Screen - Prayer Times Display
**Prerequisites:** Allow location access

- **Expected:** Prayer times display for detected location
- **Test Steps:**
  1. Wait for location to be detected (GPS may take 5-10 seconds)
  2. Wait for API call to complete
  3. Verify all 6 prayer times are displayed (Fajr, Sunrise, Dhuhr, Asr, Maghrib, Isha)
  4. Verify location name, Gregorian date, and Hijri date are shown
  
- **Result:** ✅ Prayer times should display within 30 seconds

### 3. Pull to Refresh
**Prerequisites:** Home screen is loaded

- **Test:** Pull down on the prayer times list
- **Expected:** Loading indicator shows, then prayer times refresh
- **Result:** ✅ Times should update without errors

### 4. Settings Screen - Location Display
**Prerequisites:** Home screen loaded successfully

- **Test:** Navigate to Settings tab
- **Expected:**
  - Current location (city, country) is shown
  - Latitude/Longitude displayed with 4 decimal places
  
- **Result:** ✅ Location info should be accurate

### 5. Settings Screen - Auto-Detect Location
**Prerequisites:** Settings screen open

- **Test:** Click "Detect Device Location" button
- **Expected:** 
  - Button shows loading indicator
  - Location updates after 2-5 seconds
  - Success alert shown
  
- **Result:** ✅ Location should update and prayer times refresh

### 6. Settings Screen - Manual Location Entry
**Prerequisites:** Settings screen open

- **Test Step 1 - Valid Coordinates:**
  - Enter City: "New York"
  - Enter Latitude: 40.7128
  - Enter Longitude: -74.0060
  - Click "Update Location"
  - Expected: Success alert, prayer times update for NYC
  
- **Test Step 2 - Invalid Coordinates:**
  - Enter City: "Test"
  - Enter Latitude: 999
  - Enter Longitude: 999
  - Click "Update Location"
  - Expected: Error message or fallback to cache
  
- **Result:** ✅ Both valid and invalid cases handled gracefully

### 7. Offline Functionality
**Prerequisites:** App has loaded prayer times once

- **Test:** 
  1. Disable airplane mode (disable internet)
  2. Change location or restart app
  3. Observe behavior
  
- **Expected:** 
  - Cached prayer times should display
  - Error message if cache is empty
  - Pull to refresh shows error but keeps cached data
  
- **Result:** ✅ App should use cached data gracefully

### 8. Tab Navigation
**Prerequisites:** App is running

- **Test:** 
  1. Tap "Times" tab - should show HomeScreen
  2. Tap "Settings" tab - should show SettingsScreen
  3. Switch back and forth
  
- **Expected:** Smooth transitions, no state loss
- **Result:** ✅ Navigation should work smoothly

### 9. Visual Design
**Prerequisites:** App is running

- **Test:** 
  1. Check color scheme consistency
  2. Verify text sizes are readable
  3. Check button styling
  4. Verify card shadows/elevation
  
- **Expected:**
  - Green color scheme for Islamic theme (#2E7D32)
  - Consistent spacing and padding
  - Clear visual hierarchy
  
- **Result:** ✅ UI should look professional

### 10. Error Handling
**Prerequisites:** Network available

- **Test Step 1 - Network Error:**
  - Turn off WiFi/mobile data
  - Tap refresh
  - Expected: Error message shown, cache available
  
- **Test Step 2 - Invalid Location:**
  - Enter coordinates at South Pole (latitude: -90, longitude: 0)
  - Expected: Either error message or API response for that location
  
- **Result:** ✅ Errors handled gracefully without crashes

## Device Testing

### iOS (iPhone)
- [ ] Test on iPhone 13/14 (current generation)
- [ ] Test on smaller device (iPhone SE)
- [ ] Test on larger device (iPhone 14 Pro Max)
- [ ] Verify safe area (notch) doesn't obscure content
- [ ] Test location permission flow

### Android
- [ ] Test on Android 12+ device
- [ ] Test on Android emulator
- [ ] Verify permission requests
- [ ] Test back button behavior
- [ ] Verify text scaling settings

## Performance Testing

### Load Time
- [ ] First launch: <5 seconds to show prayer times
- [ ] Location detection: <10 seconds
- [ ] Prayer times API call: <3 seconds

### Memory
- [ ] Monitor memory usage in Expo DevTools
- [ ] No memory leaks on tab switching
- [ ] Verify AsyncStorage not causing memory issues

### Network
- [ ] Test on slow 3G connection
- [ ] Test with intermittent connectivity
- [ ] Verify timeout handling (10s timeout configured)

## API Testing

### Aladhan API Verification
```bash
# Test API directly (replace coordinates with your location)
curl "https://api.aladhan.com/v1/timings?latitude=40.7128&longitude=-74.0060&timestamp=$(date +%s)&method=2"
```

Expected response should include:
```json
{
  "code": 200,
  "status": "OK",
  "data": {
    "timings": {
      "Fajr": "HH:MM",
      "Sunrise": "HH:MM",
      "Dhuhr": "HH:MM",
      "Asr": "HH:MM",
      "Maghrib": "HH:MM",
      "Isha": "HH:MM"
    }
  }
}
```

## Caching Testing

### Cache Validation
1. **First Load:**
   - Prayer times loaded from API
   - Check AsyncStorage has cached data
   - Command: `AsyncStorage.getItem('@adhan_prayer_times_cache_40.71_-74.01')`

2. **24-Hour Cache:**
   - Load app with same location
   - Should use cache instantly (no loading spinner)
   - Verify timestamp in cache is within 24 hours

3. **Expired Cache:**
   - Modify cache timestamp to >24 hours old
   - Refresh should fetch fresh API data
   - New data should cache with current timestamp

4. **Different Location:**
   - Change location
   - New cache entry created with location coordinates
   - Old cache preserved for previous location

## Testing Checklist

- [ ] App launches without crashes
- [ ] Location permission flow works
- [ ] Prayer times display correctly
- [ ] All 6 prayer times shown
- [ ] Date formats correct (both Gregorian & Hijri)
- [ ] Pull to refresh works
- [ ] Settings screen shows correct location
- [ ] Auto-detect location works
- [ ] Manual location entry works
- [ ] Tab navigation smooth
- [ ] UI responsive on different screen sizes
- [ ] Error messages user-friendly
- [ ] Offline functionality works
- [ ] Cache persists across app restarts
- [ ] No memory leaks
- [ ] API calls timeout correctly

## Known Limitations

1. **Location Accuracy:**
   - GPS accuracy depends on device
   - May take 5-10 seconds to get fix
   - Cached prayer times may differ slightly if location changes within 0.01 degree

2. **Network:**
   - Aladhan API rate limit: ~60 requests/minute per IP
   - App implements 24-hour cache to minimize requests

3. **Time Zone:**
   - App uses device time zone settings
   - Ensure device time is correctly set

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Location permission denied" | Grant app permission in Settings |
| "Failed to fetch prayer times" | Check internet connection, try refresh |
| Prayer times not updating | Check if location changed >0.01 degree |
| App crashes on startup | Clear app data, reinstall |
| Slow performance | Check device storage space, update Expo |

## Reporting Issues

When reporting bugs, include:
- Device model and OS version
- Exact steps to reproduce
- Expected vs actual behavior
- Error message (if any)
- Prayer location (lat/lon)
