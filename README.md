# SafeRoute - Smart Transit Assistant

SafeRoute is a comprehensive smart transit application that offers real-time navigation, schedules, ticketing, and multilingual travel support.

## Features

### Core Features
- **Real-Time Navigation**: Live tracking of buses, trains, and autos with real-time location updates
- **GPS Location Tracking**: Real-time geolocation tracking with device GPS
- **Smart Schedules**: View departure and arrival times for all routes with frequency information
- **Digital Ticketing**: QR code-based tickets with offline support
- **Multilingual Support**: Available in English, Tamil (தமிழ்), Hindi (हिंदी), and Telugu (తెలుగు)
- **Safety Hub**: Emergency contacts, SOS alerts, and safety features
- **AI Chatbot with Voice**: Intelligent assistant with text and audio messaging in multiple languages
- **Text-to-Speech**: Listen to chatbot responses in your preferred language

## Button Guide

### Top Navigation (Mobile)
- **Globe Icon** (Top Left): Switch between languages
- **Profile Button** (Top Right): Access your profile and settings

### Desktop Header Buttons (Transit Hub)
- **Calendar Icon**: View route schedules
- **Bell Icon**: Toggle notifications dropdown
  - Shows real-time alerts for arrivals, delays, and safety updates
  - Red dot indicates new notifications
  - Click "Clear All" to remove all notifications
- **Activity Icon**: Toggle live tracking on/off
  - Green and pulsing = Live tracking active
  - Gray = Live tracking paused

### Bottom Navigation Bar
- **Transit Hub**: Main page with live vehicle tracking and booking
- **Safety Hub**: Emergency contacts and SOS button
- **Tickets/Pass**: View your digital tickets and trip history
- **Profile**: Manage your profile, settings, and preferences

### Transit Hub Page
- **Search Bar**: Enter destinations for live navigation (press Enter to search)
- **Filter Buttons**:
  - **Safest**: Sort vehicles by safety rating (highest first)
  - **Cheapest**: Sort by price (lowest first)
  - **Express**: Show only express routes
  - **Night Safe**: Show only night-safe routes with high safety ratings
- **Book Button**: Book a vehicle and add it to your tickets

### Safety Hub
- **Emergency Contact Buttons**: Tap to call Police (100), Ambulance (108), Women Helpline (1091)
- **SOS Button**: Activate emergency alert (requires confirmation)
  - Shares your real-time GPS location with emergency contacts and authorities
  - Automatically calls emergency services
- **Save Offline**: Download safety information for offline access

### Profile Page
- **Edit Profile**: Update your name, email, phone, emergency contact, and language preference
- **Save Button**: Save profile changes (including language preference)
- **Dark Mode Toggle**: Switch between light and dark themes
- **Notifications Toggle**: Enable/disable app notifications
- **Location Services Toggle**: Enable/disable real-time GPS tracking
  - When enabled, shows your live latitude and longitude coordinates
  - Used for safety features and real-time navigation
- **Sign Out**: Log out of the app (requires confirmation)

### Chatbot
- **Robot Icon** (Bottom Right): Open AI assistant
- **Text Input**: Type questions about routes, safety, pricing, or navigation
- **Microphone Button**: Record voice messages in your language
  - Click the microphone icon to start recording
  - Speak your question in English, Tamil, Hindi, or Telugu
  - Click again to stop recording and send
  - Red pulsing icon indicates active recording
- **Speaker Button**: Play the last bot response aloud
  - Click the speaker icon in the chat header
  - Responses are spoken in your selected language
- **Multilingual Support**: Chatbot understands and responds in all four languages
- Click X to close the chatbot

## Multilingual AI Chatbot

SafeRoute's AI chatbot supports text and voice communication in multiple languages:

### Features
- **Text Chat**: Type questions in English, Tamil, Hindi, or Telugu
- **Voice Input**: Record audio messages using your device microphone
- **Voice Output**: Listen to responses with text-to-speech in your language
- **Smart Responses**: Context-aware answers about safety, routes, pricing, and emergencies

### How to Use Voice Chat
1. Click the **Robot Icon** to open the chatbot
2. Click the **Microphone Button** (bottom middle) to start recording
3. Speak your question clearly in your preferred language
4. Click the microphone again to stop and send
5. The bot will transcribe and respond in your language
6. Click the **Speaker Icon** (top right) to hear the response aloud

### Supported Languages
- **English**: Full voice recognition and text-to-speech
- **Tamil (தமிழ்)**: Native language support for input and output
- **Hindi (हिंदी)**: Voice and text support
- **Telugu (తెలుగు)**: Complete multilingual assistance

### Privacy
- Voice recordings are processed locally on your device
- Audio is not stored permanently after transcription
- Microphone access requires browser permission

## Getting Started

### Landing Page
When you first visit SafeRoute, you'll see the landing page featuring:
- Overview of all smart transit features
- How it works guide
- Quick access to launch the app

Click **"GET STARTED"** or **"LAUNCH APP"** to access the full application.

### First Time Setup
1. **Sign In**: Use Google sign-in to access the app
2. **Enable Location**: Allow location access for real-time tracking features
3. **Set Language**: Choose your preferred language from Profile settings or Language page
4. **Enable Microphone**: Allow microphone access for voice chat with the AI assistant
5. **Search Routes**: Enter your destination in the search bar
6. **Filter Options**: Use Safest, Cheapest, Express, or Night Safe filters
7. **Book**: Click the Book button on any vehicle to reserve your ride
8. **Track**: View real-time location updates on the map
9. **Safety**: Access emergency contacts anytime from the Safety Hub

## How to Change Language

There are **two ways** to change the app language, and your preference will be saved:

### Method 1: Language Page (Quick Access)
1. Click the **Globe Icon** in the top-left corner (mobile) or select **Language** from the navigation menu
2. Select your preferred language:
   - English
   - தமிழ் (Tamil)
   - हिंदी (Hindi)
   - తెలుగు (Telugu)
3. The entire app will instantly update to your chosen language
4. Your language preference is automatically saved

### Method 2: Profile Settings (Persistent)
1. Go to **Profile** from the bottom navigation
2. Click **Edit Profile**
3. Scroll to the **Language Preference** dropdown
4. Select your preferred language from the dropdown menu
5. Click **Save** to apply changes
6. Your language preference will be saved to your profile and persist across sessions

**Note**: Both methods save your language preference automatically. The app will remember your choice even after you log out and log back in.

## Real-Time Location Tracking

SafeRoute uses your device's GPS to provide real-time location services:

### How to Enable Location Tracking
1. Go to **Profile** from the bottom navigation
2. Under **Settings**, toggle **Location Services**
3. Your browser will request permission to access your location
4. Click "Allow" to enable GPS tracking

### Location Features
- **Real-Time Coordinates**: View your live latitude and longitude in the profile section
- **Safety Tracking**: Your location is shared during SOS emergencies
- **Live Navigation**: Get accurate directions and nearby vehicle information
- **Automatic Updates**: Location updates continuously while tracking is enabled

### API Used
- **Geolocation API**: Browser-native API for accessing device GPS
- **watchPosition()**: Continuous real-time position tracking with high accuracy
- **getCurrentPosition()**: One-time location request for initial setup

**Privacy Note**: Your location data is only used for app functionality and is never shared without your explicit consent (e.g., during SOS activation).

## Quick Start

1. **Sign In**: Use Google sign-in to access the app
2. **Enable Location**: Allow location access for real-time tracking features
3. **Set Language**: Choose your preferred language from Profile settings or Language page
4. **Search Routes**: Enter your destination in the search bar
5. **Filter Options**: Use Safest, Cheapest, Express, or Night Safe filters
6. **Book**: Click the Book button on any vehicle to reserve your ride
7. **Track**: View real-time location updates on the map
8. **Safety**: Access emergency contacts anytime from the Safety Hub

## Technology Stack

- React with Next.js
- TypeScript
- Tailwind CSS
- Lucide Icons
- Geolocation API (Real-time GPS tracking)
- Web Audio API (Voice recording)
- Speech Recognition API (Voice input)
- Speech Synthesis API (Text-to-speech output)

## Notes

- **Dark Mode**: The app starts in dark mode by default. Toggle to light mode in Profile settings.
- Notifications appear in real-time for route updates, delays, and safety alerts
- Live Activity tracking shows your current location and nearby vehicles
- All features work offline when "Save Offline" is enabled
- Profile information (including language preference) is saved locally and persists across sessions
- Location tracking requires browser permission and works best with GPS-enabled devices
- SOS feature automatically shares your precise GPS coordinates with emergency services
- Voice chat requires microphone permission and works best in quiet environments
- Text-to-speech is supported in most modern browsers
