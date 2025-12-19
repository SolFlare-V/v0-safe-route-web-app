"use client"

import type React from "react"

import { useState, useRef } from "react"
import { X, Send, Mic, MicOff, Volume2 } from "lucide-react"

const TRANSLATIONS = {
  en: {
    signIn: "SIGN IN",
    signInWith: "SIGN IN WITH",
    welcome: "WELCOME",
    bookSafe: "BOOK YOUR SAFE JOURNEY",
    search: "Search routes, places...",
    safest: "Safest",
    cheapest: "Cheapest",
    express: "Express",
    nightSafe: "Night Safe",
    availableNow: "AVAILABLE NOW",
    book: "Book",
    away: "away",
    safety: "Safety",
    schedule: "Schedule",
    transitHub: "Transit Hub",
    safetyHub: "Safety Hub",
    tickets: "Tickets / Pass",
    profile: "Profile",
    language: "Language",
    emergencyContacts: "Emergency Contacts",
    police: "Police",
    ambulance: "Ambulance",
    women: "Women Helpline",
    sos: "SOS - Emergency Alert",
    activateSos: "Activate Emergency SOS",
    cancel: "Cancel",
    saveOffline: "SAVE OFFLINE",
    myTrips: "My Trips",
    totalTrips: "Total Trips",
    distanceTraveled: "Distance Traveled",
    carbonSaved: "Carbon Saved",
    editProfile: "Edit Profile",
    name: "Name",
    email: "Email",
    phone: "Phone",
    emergencyContact: "Emergency Contact",
    save: "Save",
    settings: "Settings",
    darkMode: "Dark Mode",
    notifications: "Notifications",
    locationServices: "Location Services",
    signOut: "Sign Out",
    confirmSignOut: "Are you sure you want to sign out?",
    scheduleTitle: "Route Schedules",
    departure: "Departure",
    arrival: "Arrival",
    frequency: "Frequency",
    chooseLanguage: "Choose your preferred language for the app",
    multilingualSupport: "Multilingual Travel Support",
    multilingualDesc:
      "SafeRoute supports multiple languages to help you navigate comfortably. Real-time translations are available for announcements, route information, and emergency alerts.",
    saveChanges: "Save Changes",
    chatbotWelcome: "Hello! I'm SafeRoute AI. How can I help you navigate safely today?",
    chatbotHelp: "I can help you with route safety, pricing, express options, night travel, and emergency features.",
  },
  ta: {
    signIn: "உள்நுழை",
    signInWith: "உள்நுழைய",
    welcome: "வரவேற்கிறோம்",
    bookSafe: "உங்கள் பாதுகாப்பான பயணத்தை முன்பதிவு செய்யுங்கள்",
    search: "வழிகள், இடங்களைத் தேடுங்கள்...",
    safest: "பாதுகாப்பானது",
    cheapest: "மலிவானது",
    express: "விரைவு",
    nightSafe: "இரவு பாதுகாப்பு",
    availableNow: "இப்போது கிடைக்கும்",
    book: "முன்பதிவு",
    away: "தூரத்தில்",
    safety: "பாதுகாப்பு",
    schedule: "அட்டவணை",
    transitHub: "போக்குவரத்து மையம்",
    safetyHub: "பாதுகாப்பு மையம்",
    tickets: "டிக்கெட் / பாஸ்",
    profile: "சுயவிவரம்",
    language: "மொழி",
    emergencyContacts: "அவசர தொடர்புகள்",
    police: "காவல்துறை",
    ambulance: "ஆம்புலன்ஸ்",
    women: "பெண்கள் உதவி",
    sos: "அவசர எச்சரிக்கை",
    activateSos: "அவசர SOS ஐ செயல்படுத்து",
    cancel: "ரத்து செய்",
    saveOffline: "ஆஃப்லைனில் சேமி",
    myTrips: "எனது பயணங்கள்",
    totalTrips: "மொத்த பயணங்கள்",
    distanceTraveled: "பயணித்த தூரம்",
    carbonSaved: "கார்பன் சேமிப்பு",
    editProfile: "சுயவிவரத்தைத் திருத்து",
    name: "பெயர்",
    email: "மின்னஞ்சல்",
    phone: "தொலைபேசி",
    emergencyContact: "அவசர தொடர்பு",
    save: "சேமி",
    settings: "அமைப்புகள்",
    darkMode: "இருண்ட பயன்முறை",
    notifications: "அறிவிப்புகள்",
    locationServices: "இட சேவைகள்",
    signOut: "வெளியேறு",
    confirmSignOut: "நிச்சயமாக வெளியேற விரும்புகிறீர்களா?",
    scheduleTitle: "வழி அட்டவணைகள்",
    departure: "புறப்படுதல்",
    arrival: "வருகை",
    frequency: "அதிர்வெண்",
    chooseLanguage: "பயன்பாட்டிற்கான உங்கள் விருப்பமான மொழியைத் தேர்ந்தெடுக்கவும்",
    multilingualSupport: "பன்மொழி பயண ஆதரவு",
    multilingualDesc:
      "SafeRoute பல மொழிகளை ஆதரிக்கிறது. அறிவிப்புகள், வழி தகவல் மற்றும் அவசர எச்சரிக்கைகளுக்கு நிகழ்நேர மொழிபெயர்ப்புகள் கிடைக்கும்.",
    saveChanges: "மாற்றங்களைச் சேமி",
    chatbotWelcome: "வணக்கம்! நான் SafeRoute AI. இன்று நான் உங்களுக்கு எப்படி பாதுகாப்பாக வழிகாட்ட உதவ முடியும்?",
    chatbotHelp: "வழி பாதுகாப்பு, விலை, விரைவு விருப்பங்கள், இரவு பயணம் மற்றும் அவசர அம்சங்களில் நான் உங்களுக்கு உதவ முடியும்.",
  },
  hi: {
    signIn: "साइन इन करें",
    signInWith: "साइन इन करें",
    welcome: "स्वागत है",
    bookSafe: "अपनी सुरक्षित यात्रा बुक करें",
    search: "रूट, स्थान खोजें...",
    safest: "सबसे सुरक्षित",
    cheapest: "सबसे सस्ता",
    express: "एक्सप्रेस",
    nightSafe: "रात सुरक्षित",
    availableNow: "अभी उपलब्ध",
    book: "बुक करें",
    away: "दूर",
    safety: "सुरक्षा",
    schedule: "समय सारणी",
    transitHub: "ट्रांज़िट हब",
    safetyHub: "सुरक्षा हब",
    tickets: "टिकट / पास",
    profile: "प्रोफ़ाइल",
    language: "भाषा",
    emergencyContacts: "आपातकालीन संपर्क",
    police: "पुलिस",
    ambulance: "एम्बुलेंस",
    women: "महिला हेल्पलाइन",
    sos: "एसओएस - आपातकालीन चेतावनी",
    activateSos: "आपातकालीन SOS सक्रिय करें",
    cancel: "रद्द करें",
    saveOffline: "ऑफ़लाइन सहेजें",
    myTrips: "मेरी यात्राएं",
    totalTrips: "कुल यात्राएं",
    distanceTraveled: "यात्रा की गई दूरी",
    carbonSaved: "कार्बन बचाया",
    editProfile: "प्रोफ़ाइल संपादित करें",
    name: "नाम",
    email: "ईमेल",
    phone: "फ़ोन",
    emergencyContact: "आपातकालीन संपर्क",
    save: "सहेजें",
    settings: "सेटिंग्स",
    darkMode: "डार्क मोड",
    notifications: "सूचनाएं",
    locationServices: "स्थान सेवाएं",
    signOut: "साइन आउट",
    confirmSignOut: "क्या आप वाकई साइन आउट करना चाहते हैं?",
    scheduleTitle: "रूट शेड्यूल",
    departure: "प्रस्थान",
    arrival: "आगमन",
    frequency: "आवृत्ति",
    chooseLanguage: "ऐप के लिए अपनी पसंदीदा भाषा चुनें",
    multilingualSupport: "बहुभाषी यात्रा सहायता",
    multilingualDesc:
      "SafeRoute आपको आराम से नेविगेट करने में मदद करने के लिए कई भाषाओं का समर्थन करता है। घोषणाओं, रूट जानकारी और आपातकालीन चेतावनियों के लिए वास्तविक समय अनुवाद उपलब्ध हैं।",
    saveChanges: "परिवर्तन सहेजें",
    chatbotWelcome: "नमस्ते! मैं SafeRoute AI हूं। आज मैं आपको सुरक्षित रूप से नेविगेट करने में कैसे मदद कर सकता हूं?",
    chatbotHelp: "मैं मार्ग सुरक्षा, मूल्य निर्धारण, एक्सप्रेस विकल्प, रात की यात्रा और आपातकालीन सुविधाओं में आपकी मदद कर सकता हूं।",
  },
  te: {
    signIn: "సైన్ ఇన్ చేయండి",
    signInWith: "సైన్ ఇన్ చేయండి",
    welcome: "స్వాగతం",
    bookSafe: "మీ సురక్షిత ప్రయాణాన్ని బుక్ చేయండి",
    search: "మార్గాలు, ప్రదేశాలు శోధించండి...",
    safest: "అత్యంత సురక్షితమైనది",
    cheapest: "చౌకైనది",
    express: "ఎక్స్‌ప్రెస్",
    nightSafe: "రాత్రి సురక్షితం",
    availableNow: "ఇప్పుడు అందుబాటులో",
    book: "బుక్ చేయండి",
    away: "దూరంలో",
    safety: "భద్రత",
    schedule: "షెడ్యూల్",
    transitHub: "ట్రాన్సిట్ హబ్",
    safetyHub: "సేఫ్టి హబ్",
    tickets: "టిక్కెట్లు / పాస్",
    profile: "ప్రొఫైల్",
    language: "భాష",
    emergencyContacts: "అత్యవసర పరిచయాలు",
    police: "పోలీసులు",
    ambulance: "అంబులెన్స్",
    women: "మహిళల హెల్ప్‌లైన్",
    sos: "SOS - అత్యవసర హెచ్చరిక",
    activateSos: "అత్యవసర SOSని సక్రియం చేయండి",
    cancel: "రద్దు చేయండి",
    saveOffline: "ఆఫ్‌లైన్‌లో సేవ్ చేయండి",
    myTrips: "నా ప్రయాణాలు",
    totalTrips: "మొత్తం ప్రయాణాలు",
    distanceTraveled: "ప్రయాణించిన దూరం",
    carbonSaved: "కార్బన్ ఆదా",
    editProfile: "ప్రొఫైల్ సవరించండి",
    name: "పేరు",
    email: "ఇమెయిల్",
    phone: "ఫోన్",
    emergencyContact: "అత్యవసర పరిచయం",
    save: "సేవ్ చేయండి",
    settings: "సెట్టింగ్‌లు",
    darkMode: "డార్క్ మోడ్",
    notifications: "నోటిఫికేషన్లు",
    locationServices: "లొకేషన్ సేవలు",
    signOut: "సైన్ అవుట్",
    confirmSignOut: "మీరు ఖచ్చితంగా సైన్ అవుట్ చేయాలనుకుంటున్నారా?",
    scheduleTitle: "రూట్ షెడ్యూల్స్",
    departure: "నిష్క్రమణ",
    arrival: "రాక",
    frequency: "ఫ్రీక్వెన్సీ",
    chooseLanguage: "యాప్ కోసం మీ ఇష్టమైన భాషను ఎంచుకోండి",
    multilingualSupport: "బహుభాషా ప్రయాణ మద్దతు",
    multilingualDesc:
      "SafeRoute మీరు సౌకర్యవంతంగా నావిగేట్ చేయడంలో సహాయపడటానికి బహుళ భాషలకు మద్దతు ఇస్తుంది. ప్రకటనలు, రూట్ సమాచారం మరియు అత్యవసర హెచ్చరికల కోసం నిజ-సమయ అనువాదాలు అందుబాటులో ఉన్నాయి.",
    saveChanges: "మార్పులను సేవ్ చేయండి",
    chatbotWelcome: "హలో! నేను SafeRoute AI. ఈరోజు నేను మీకు సురక్షితంగా నావిగేట్ చేయడంలో ఎలా సహాయం చేయగలను?",
    chatbotHelp: "రూట్ భద్రత, ధర, ఎక్స్‌ప్రెస్ ఎంపికలు, రాత్రి ప్రయాణం మరియు అత్యవసర ఫీచర్లలో నేను మీకు సహాయం చేయగలను.",
  },
}

export default function SafeRouteApp() {
  const [isSignedIn, setIsSignedIn] = useState(false)
  const [activePage, setActivePage] = useState("transit")
  const scrollRef = useRef<HTMLDivElement>(null)

  const [darkMode, setDarkMode] = useState(true)
  const [bookingStatus, setBookingStatus] = useState<"idle" | "booking" | "success">("idle")
  const [isChatOpen, setIsChatOpen] = useState(false)

  const [chatMessages, setChatMessages] = useState([
    { role: "bot", text: "Hello! I'm SafeRoute AI. How can I help you navigate safely today?" },
  ])
  const [chatInput, setChatInput] = useState("")

  const [isRecording, setIsRecording] = useState(false)
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])

  const [activeFilter, setActiveFilter] = useState<"Safest" | "Cheapest" | "Express" | "Night Safe">("Safest")
  const [isEditingProfile, setIsEditingProfile] = useState(false)

  const initialProfile = {
    name: "Transit User",
    email: "",
    phone: "",
    emergencyContact: "",
    language: "en",
    profileImage: "",
    memberSince: "December 2025",
    trips: 127,
    saved: 2400,
    safetyScore: 100,
  }

  const [userProfile, setUserProfile] = useState(initialProfile)
  const [profileForm, setProfileForm] = useState(initialProfile)

  const [language, setLanguage] = useState("en")
  const [showSignOutConfirm, setShowSignOutConfirm] = useState(false)

  const [notifications, setNotifications] = useState<Array<{ id: number; message: string; time: string }>>([
    { id: 1, message: "Bus 42A arriving in 5 minutes", time: "2 min ago" },
    { id: 2, message: "Route update: Express 15 delayed", time: "10 min ago" },
    { id: 3, message: "Safety alert: High traffic on Main St", time: "30 min ago" },
  ])
  const [showNotifications, setShowNotifications] = useState(false)
  const [liveActivity, setLiveActivity] = useState(true)

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder
      audioChunksRef.current = []

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data)
        }
      }

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" })
        setAudioBlob(audioBlob)
        processAudioMessage(audioBlob)
        stream.getTracks().forEach((track) => track.stop())
      }

      mediaRecorder.start()
      setIsRecording(true)
    } catch (error) {
      console.error("Error accessing microphone:", error)
      alert("Could not access microphone. Please check permissions.")
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
    }
  }

  const processAudioMessage = (blob: Blob) => {
    // Simulate audio transcription
    const audioMessage = `[Audio message in ${languageNames[language]}]`
    setChatMessages((prev) => [...prev, { role: "user", text: audioMessage }])

    setTimeout(() => {
      const botResponse = getMultilingualResponse("audio", language)
      setChatMessages((prev) => [...prev, { role: "bot", text: botResponse }])

      // Play audio response
      speakResponse(botResponse, language)
    }, 800)
  }

  const speakResponse = (text: string, lang: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text)

      // Map language codes to speech synthesis language codes
      const langMap: Record<string, string> = {
        en: "en-US",
        ta: "ta-IN",
        hi: "hi-IN",
        te: "te-IN",
      }

      utterance.lang = langMap[lang] || "en-US"
      utterance.rate = 0.9
      utterance.pitch = 1

      window.speechSynthesis.speak(utterance)
    }
  }

  const getMultilingualResponse = (query: string, lang: string): string => {
    const lowerQuery = query.toLowerCase()

    const responses: Record<string, Record<string, string>> = {
      en: {
        safe: "For the safest route, I recommend the N1 or M3 lines with 9.5+ safety ratings. They have CCTV coverage, emergency buttons, and real-time tracking.",
        cheap: "The most affordable option is the M3 Metro at ₹15. The N2 Express is also budget-friendly at ₹18.",
        fast: "For fastest travel, take the N2 Express (8 min) or E1 Auto Rikshaw (12 min). Both are express routes with fewer stops.",
        night: "Night-safe routes include N1 and M3 with enhanced security, well-lit stops, and 24/7 CCTV monitoring.",
        emergency:
          "In case of emergency, use the SOS button in the Safety Hub. Your location will be shared with authorities immediately.",
        audio: "I received your audio message. How can I help you with your transit needs today?",
        default:
          "I can help you with route safety, pricing, express options, night travel, and emergency features. What would you like to know?",
      },
      ta: {
        safe: "பாதுகாப்பான வழிக்கு, 9.5+ பாதுகாப்பு மதிப்பீடுகளுடன் N1 அல்லது M3 பாதைகளை நான் பரிந்துரைக்கிறேன். இவை CCTV கவரேஜ், அவசர பொத்தான்கள் மற்றும் நிகழ்நேர கண்காணிப்பு கொண்டவை.",
        cheap: "மிகவும் மலிவான விருப்பம் M3 மெட்ரோ ₹15. N2 எக்ஸ்பிரஸ் ₹18 இல் பட்ஜெட்-நட்பு.",
        fast: "வேகமான பயணத்திற்கு, N2 எக்ஸ்பிரஸ் (8 நிமி) அல்லது E1 ஆட்டோ ரிக்ஷா (12 நிமி) எடுங்கள்.",
        night:
          "இரவு-பாதுகாப்பு வழிகளில் N1 மற்றும் M3 மேம்படுத்தப்பட்ட பாதுகாப்பு, நன்கு ஒளிரும் நிறுத்தங்கள் மற்றும் 24/7 CCTV கண்காணிப்புடன் உள்ளன.",
        emergency: "அவசர சமயத்தில், பாதுகாப்பு ஹப்பில் SOS பொத்தானைப் பயன்படுத்தவும். உங்கள் இடம் உடனடியாக அதிகாரிகளுடன் பகிரப்படும்.",
        audio: "உங்கள் ஆடியோ செய்தியைப் பெற்றேன். இன்று உங்கள் போக்குவரத்து தேவைகளில் நான் உங்களுக்கு எப்படி உதவ முடியும்?",
        default: "வழி பாதுகாப்பு, விலை, விரைவு விருப்பங்கள், இரவு பயணம் மற்றும் அவசர அம்சங்களில் நான் உங்களுக்கு உதவ முடியும்.",
      },
      hi: {
        safe: "सबसे सुरक्षित मार्ग के लिए, मैं 9.5+ सुरक्षा रेटिंग वाली N1 या M3 लाइनों की सिफारिश करता हूं। इनमें CCTV कवरेज, आपातकालीन बटन और रीयल-टाइम ट्रैकिंग है।",
        cheap: "सबसे किफायती विकल्प ₹15 पर M3 मेट्रो है। N2 एक्सप्रेस भी ₹18 में बजट-फ्रेंडली है।",
        fast: "सबसे तेज यात्रा के लिए, N2 एक्सप्रेस (8 मिनट) या E1 ऑटो रिक्शा (12 मिनट) लें।",
        night: "रात-सुरक्षित मार्गों में N1 और M3 शामिल हैं जिनमें बेहतर सुरक्षा, अच्छी तरह से रोशनी वाले स्टॉप और 24/7 CCTV निगरानी है।",
        emergency: "आपात स्थिति में, सेफ्टी हब में SOS बटन का उपयोग करें। आपकी लोकेशन तुरंत अधिकारियों के साथ साझा की जाएगी।",
        audio: "मुझे आपका ऑडियो संदेश मिला। मैं आज आपकी ट्रांज़िट जरूरतों में कैसे मदद कर सकता हूं?",
        default: "मैं मार्ग सुरक्षा, मूल्य निर्धारण, एक्सप्रेस विकल्प, रात की यात्रा और आपातकालीन सुविधाओं में आपकी मदद कर सकता हूं।",
      },
      te: {
        safe: "అత్యంత సురక్షితమైన మార్గం కోసం, నేను 9.5+ భద్రతా రేటింగ్‌లతో N1 లేదా M3 లైన్‌లను సిఫార్సు చేస్తున్నాను. వీటికి CCTV కవరేజ్, అత్యవసర బటన్‌లు మరియు రియల్-టైమ్ ట్రాకింగ్ ఉన్నాయి.",
        cheap: "అత్యంత సరసమైన ఎంపిక ₹15 వద్ద M3 మెట్రో. N2 ఎక్స్‌ప్రెస్ కూడా ₹18 వద్ద బడ్జెట్-స్నేహపూర్వకంగా ఉంది.",
        fast: "వేగవంతమైన ప్రయాణం కోసం, N2 ఎక్స్‌ప్రెస్ (8 నిమి) లేదా E1 ఆటో రిక్షా (12 నిమి) తీసుకోండి.",
        night: "రాత్రి-సురక్షిత మార్గాలలో మెరుగైన భద్రత, బాగా వెలిగించిన స్టాప్‌లు మరియు 24/7 CCTV పర్యవేక్షణతో N1 మరియు M3 ఉన్నాయి.",
        emergency: "అత్యవసర పరిస్థితుల్లో, సేఫ్టీ హబ్‌లో SOS బటన్‌ను ఉపయోగించండి. మీ లొకేషన్ వెంటనే అధికారులతో భాగస్వామ్యం చేయబడుతుంది.",
        audio: "మీ ఆడియో సందేశం నాకు అందింది. ఈరోజు మీ ట్రాన్సిట్ అవసరాలలో నేను మీకు ఎలా సహాయం చేయగలను?",
        default: "రూట్ భద్రత, ధర, ఎక్స్‌ప్రెస్ ఎంపికలు, రాత్రి ప్రయాణం మరియు అత్యవసర ఫీచర్లలో నేను మీకు సహాయం చేయగలను.",
      },
    }

    const langResponses = responses[lang] || responses.en

    if (
      lowerQuery.includes("safe") ||
      lowerQuery.includes("safety") ||
      lowerQuery.includes("பாதுகாப்பு") ||
      lowerQuery.includes("सुरक्षा") ||
      lowerQuery.includes("భద్రత")
    ) {
      return langResponses.safe
    } else if (
      lowerQuery.includes("cheap") ||
      lowerQuery.includes("price") ||
      lowerQuery.includes("மலிவ") ||
      lowerQuery.includes("सस्ता") ||
      lowerQuery.includes("చౌక")
    ) {
      return langResponses.cheap
    } else if (
      lowerQuery.includes("fast") ||
      lowerQuery.includes("express") ||
      lowerQuery.includes("விரைவு") ||
      lowerQuery.includes("तेज") ||
      lowerQuery.includes("వేగ")
    ) {
      return langResponses.fast
    } else if (
      lowerQuery.includes("night") ||
      lowerQuery.includes("இரவு") ||
      lowerQuery.includes("रात") ||
      lowerQuery.includes("రాత్రి")
    ) {
      return langResponses.night
    } else if (
      lowerQuery.includes("sos") ||
      lowerQuery.includes("emergency") ||
      lowerQuery.includes("அவசர") ||
      lowerQuery.includes("आपात") ||
      lowerQuery.includes("అత్యవసర")
    ) {
      return langResponses.emergency
    } else if (
      lowerQuery.includes("audio") ||
      lowerQuery.includes("ஆடியோ") ||
      lowerQuery.includes("ऑडियो") ||
      lowerQuery.includes("ఆడియో")
    ) {
      return langResponses.audio
    } else {
      return langResponses.default
    }
  }

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang)
    setUserProfile({ ...userProfile, language: lang })

    const welcomeKey = "chatbotWelcome" as keyof typeof TRANSLATIONS.en
    const newWelcome = TRANSLATIONS[lang as keyof typeof TRANSLATIONS][welcomeKey] || TRANSLATIONS.en[welcomeKey]
    setChatMessages([{ role: "bot", text: newWelcome }])

    setActivePage("transit")
  }

  const handleSendMessage = (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!chatInput.trim()) return

    setChatMessages((prev) => [...prev, { role: "user", text: chatInput }])
    const userMessage = chatInput.toLowerCase()
    setChatInput("")

    setTimeout(() => {
      const botResponse = getMultilingualResponse(userMessage, language)
      setChatMessages((prev) => [...prev, { role: "bot", text: botResponse }])
    }, 800)
  }

  const t = (key: keyof typeof TRANSLATIONS.en) => {
    return TRANSLATIONS[language as keyof typeof TRANSLATIONS][key] || TRANSLATIONS.en[key]
  }

  const languageNames: Record<string, string> = {
    en: "English",
    ta: "Tamil",
    hi: "Hindi",
    te: "Telugu",
  }
  const languageFlags: Record<string, string> = {
    en: "🇬🇧",
    ta: "🇮🇳",
    hi: "🇮🇳",
    te: "🇮🇳",
  }

  return (
    <div
      className={`min-h-screen transition-colors ${darkMode ? "bg-slate-950 text-white" : "bg-slate-50 text-slate-900"}`}
    >
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsChatOpen(!isChatOpen)}
        aria-label={isChatOpen ? "Close Chat" : "Open Chat"}
        className="fixed bottom-24 right-6 md:bottom-8 md:right-8 w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-2xl shadow-2xl shadow-indigo-500/30 flex items-center justify-center active:scale-90 transition-transform z-50 hover:scale-105 touch-manipulation"
      >
        {isChatOpen ? (
          <X size={28} />
        ) : (
          <div className="relative flex items-center justify-center">
            <div className="absolute w-6 h-6 bg-white/20 rounded-lg animate-pulse" />
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="relative z-10">
              <rect x="8" y="10" width="16" height="14" rx="3" fill="white" />
              <line x1="16" y1="6" x2="16" y2="10" stroke="white" strokeWidth="2" strokeLinecap="round" />
              <circle cx="16" cy="6" r="1.5" fill="white" />
              <circle cx="12" cy="16" r="2" fill="#6366f1" />
              <circle cx="20" cy="16" r="2" fill="#6366f1" />
              <path d="M 11 20 Q 16 22 21 20" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            </svg>
          </div>
        )}
      </button>

      {/* Chat Window */}
      {isChatOpen && (
        <div
          className={`fixed bottom-44 right-6 md:bottom-24 md:right-8 w-[90vw] md:w-96 h-[60vh] rounded-3xl border-2 shadow-2xl flex flex-col z-50 transition-all animate-in slide-in-from-bottom-8 ${
            darkMode ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"
          }`}
        >
          <div className="p-4 border-b border-slate-700/30 flex items-center gap-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-t-3xl">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="6" y="7" width="12" height="10" rx="2" fill="white" />
                <line x1="12" y1="4" x2="12" y2="7" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="12" cy="4" r="1" fill="white" />
                <circle cx="9" cy="11" r="1.5" fill="#6366f1" />
                <circle cx="15" cy="11" r="1.5" fill="#6366f1" />
                <path d="M 8 14 Q 12 16 16 14" stroke="#6366f1" strokeWidth="1.2" strokeLinecap="round" fill="none" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="font-black text-sm text-white">SafeRoute AI</h3>
              <p className="text-[10px] text-white/70 uppercase font-bold">{languageNames[language]} Assistant</p>
            </div>
            <button
              onClick={() => {
                const lastBotMessage = chatMessages.filter((m) => m.role === "bot").pop()
                if (lastBotMessage) {
                  speakResponse(lastBotMessage.text, language)
                }
              }}
              className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
              aria-label="Play last message"
            >
              <Volume2 size={16} className="text-white" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
            {chatMessages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    msg.role === "user"
                      ? "bg-indigo-600 text-white rounded-br-sm"
                      : darkMode
                        ? "bg-slate-700 rounded-bl-sm"
                        : "bg-slate-100 rounded-bl-sm"
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-700/30 flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder={
                language === "en"
                  ? "Ask anything..."
                  : language === "ta"
                    ? "எதையும் கேளுங்கள்..."
                    : language === "hi"
                      ? "कुछ भी पूछें..."
                      : "ఏదైనా అడగండి..."
              }
              className={`flex-1 px-4 py-3 rounded-xl border outline-none transition-all ${
                darkMode
                  ? "bg-slate-900 border-slate-700 focus:border-indigo-500"
                  : "bg-slate-50 border-slate-200 focus:border-indigo-500"
              }`}
            />
            <button
              type="button"
              onClick={isRecording ? stopRecording : startRecording}
              aria-label={isRecording ? "Stop Recording" : "Start Recording"}
              className={`w-12 h-12 rounded-xl flex items-center justify-center active:scale-90 transition-all touch-manipulation ${
                isRecording ? "bg-red-600 text-white animate-pulse" : "bg-slate-700 text-white hover:bg-slate-600"
              }`}
            >
              {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
            </button>
            <button
              type="submit"
              aria-label="Send Message"
              className="w-12 h-12 bg-indigo-600 text-white rounded-xl flex items-center justify-center active:scale-90 transition-transform touch-manipulation"
            >
              <Send size={20} />
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
