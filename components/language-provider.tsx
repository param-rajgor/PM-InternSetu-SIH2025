"use client"

import type React from "react"

import { createContext, useContext, useState, useEffect } from "react"

interface LanguageContextType {
  language: string
  setLanguage: (lang: string) => void
  t: (key: string) => string
}

const translations = {
  en: {
    // App basics
    "app.title": "PM InternSetu",
    "app.subtitle": "Find Your Perfect Internship",
    "app.description": "AI-powered internship recommendations for youth across India",

    // Authentication
    "auth.login": "Login",
    "auth.signup": "Sign Up",
    "auth.email": "Email",
    "auth.password": "Password",
    "auth.name": "Full Name",
    "auth.phone": "Phone Number",
    "auth.location": "Location",
    "auth.age": "Age",
    "auth.education": "Education",
    "auth.login.button": "Sign In",
    "auth.signup.button": "Create Account",
    "auth.switch.login": "Already have an account? Sign in",
    "auth.switch.signup": "Don't have an account? Sign up",
    "auth.welcome.back": "Welcome back! Please sign in to continue.",
    "auth.create.account": "Create your account to get personalized internship recommendations.",

    // Navigation
    "nav.dashboard": "Dashboard",
    "nav.internships": "Browse Internships",
    "nav.profile": "Profile",
    "nav.history": "History",
    "nav.logout": "Logout",
    "nav.notifications": "Notifications",

    // Dashboard
    "dashboard.welcome": "Welcome back",
    "dashboard.recommendations": "Recommended for You",
    "dashboard.history": "Application History",
    "dashboard.stats.matches": "New Matches",
    "dashboard.stats.saved": "Saved",
    "dashboard.stats.applied": "Applied",
    "dashboard.recent.activity": "Recent Activity",
    "dashboard.no.activity": "No recent activity",

    // Internships
    "internship.apply": "Apply Now",
    "internship.save": "Save",
    "internship.saved": "Saved",
    "internship.details": "View Details",
    "internship.fulltime": "Full Time",
    "internship.parttime": "Part Time",
    "internship.remote": "Remote",
    "internship.onsite": "On-site",
    "internship.duration": "Duration",
    "internship.salary": "Salary",
    "internship.company": "Company",
    "internship.skills.required": "Required Skills",
    "internship.posted": "Posted",
    "internship.match.score": "match",

    // Filters
    "filter.search": "Search by title, company, or skills...",
    "filter.location": "Location",
    "filter.type": "Type",
    "filter.salary": "Salary",
    "filter.domain": "Domain",
    "filter.experience": "Experience Level",
    "filter.clear": "Clear All Filters",
    "filter.show": "Show Filters",
    "filter.hide": "Hide Filters",
    "filter.salary.range": "Salary Range",
    "filter.sort.by": "Sort By",
    "filter.sort.relevance": "Relevance (AI Match)",
    "filter.sort.salary.high": "Salary: High to Low",
    "filter.sort.salary.low": "Salary: Low to High",
    "filter.sort.recent": "Most Recent",

    // Profile
    "profile.personal.info": "Personal Information",
    "profile.education": "Education",
    "profile.experience": "Experience",
    "profile.skills": "Skills",
    "profile.interests": "Domain Interests",
    "profile.completion": "Profile Completion",
    "profile.edit": "Edit Profile",
    "profile.save": "Save Changes",
    "profile.cancel": "Cancel",
    "profile.complete": "Complete",
    "profile.incomplete": "Incomplete",

    // Onboarding
    "onboarding.title": "Complete Your Profile",
    "onboarding.subtitle": "Help us find the perfect internships for you",
    "onboarding.step": "Step",
    "onboarding.of": "of",
    "onboarding.education.title": "Educational Background",
    "onboarding.education.description": "Tell us about your education",
    "onboarding.skills.title": "Skills & Abilities",
    "onboarding.skills.description": "What skills do you have?",
    "onboarding.interests.title": "Domain Interests",
    "onboarding.interests.description": "Which areas interest you? (Select up to 5)",
    "onboarding.experience.title": "Experience",
    "onboarding.experience.description": "Any prior work or project experience?",
    "onboarding.next": "Next",
    "onboarding.previous": "Previous",
    "onboarding.complete": "Complete Profile",
    "onboarding.add.skill": "Add custom skill",
    "onboarding.selected.skills": "Selected skills",
    "onboarding.max.interests": "You can select up to 5 domain interests.",

    // Application History
    "history.title": "Application History",
    "history.subtitle": "Track all your internship applications and their status",
    "history.total": "Total Applied",
    "history.accepted": "Accepted",
    "history.under.review": "Under Review",
    "history.rejected": "Rejected",
    "history.status.accepted": "Accepted",
    "history.status.under.review": "Under Review",
    "history.status.rejected": "Rejected",
    "history.applied": "Applied",
    "history.updated": "Updated",
    "history.no.applications": "No applications yet",
    "history.start.applying": "Start applying to internships to see your application history here.",

    // Chatbot
    "chatbot.help": "Need help?",
    "chatbot.greeting": "Hi! I'm here to help you find the perfect internship. What can I assist you with?",
    "chatbot.assistant": "AI Assistant",
    "chatbot.help.description": "Here to help you find internships",
    "chatbot.placeholder": "Ask me anything about internships...",
    "chatbot.quick.skills": "Skills",
    "chatbot.quick.apply": "Apply",
    "chatbot.quick.profile": "Profile",
    "chatbot.popup.title": "Welcome to PM InternSetu!",
    "chatbot.popup.message":
      "Would you like to chat with our AI assistant to get personalized internship recommendations?",
    "chatbot.popup.yes": "Yes, let's chat!",
    "chatbot.popup.no": "Maybe later",
    "chatbot.popup.dont.show": "Don't show this again",

    // Messages
    "message.profile.updated": "Profile updated successfully!",
    "message.profile.completed": "Profile completed!",
    "message.application.submitted": "Application submitted!",
    "message.saved.internship": "Internship saved successfully!",
    "message.removed.saved": "Removed from saved",
    "message.error": "Something went wrong. Please try again.",
    "message.login.success": "Welcome back!",
    "message.signup.success": "Account created successfully!",

    // Common
    "common.loading": "Loading...",
    "common.search": "Search",
    "common.filter": "Filter",
    "common.all": "All",
    "common.yes": "Yes",
    "common.no": "No",
    "common.save": "Save",
    "common.cancel": "Cancel",
    "common.edit": "Edit",
    "common.delete": "Delete",
    "common.view": "View",
    "common.close": "Close",
    "common.back": "Back",
    "common.next": "Next",
    "common.previous": "Previous",
    "common.submit": "Submit",
    "common.refresh": "Refresh",
  },
  hi: {
    // App basics
    "app.title": "पीएम इंटर्नसेतु",
    "app.subtitle": "अपनी परफेक्ट इंटर्नशिप खोजें",
    "app.description": "भारत भर के युवाओं के लिए AI-संचालित इंटर्नशिप सुझाव",

    // Authentication
    "auth.login": "लॉगिन",
    "auth.signup": "साइन अप",
    "auth.email": "ईमेल",
    "auth.password": "पासवर्ड",
    "auth.name": "पूरा नाम",
    "auth.phone": "फोन नंबर",
    "auth.location": "स्थान",
    "auth.age": "उम्र",
    "auth.education": "शिक्षा",
    "auth.login.button": "साइन इन करें",
    "auth.signup.button": "खाता बनाएं",
    "auth.switch.login": "पहले से खाता है? साइन इन करें",
    "auth.switch.signup": "खाता नहीं है? साइन अप करें",
    "auth.welcome.back": "वापसी पर स्वागत है! कृपया जारी रखने के लिए साइन इन करें।",
    "auth.create.account": "व्यक्तिगत इंटर्नशिप सुझाव पाने के लिए अपना खाता बनाएं।",

    // Navigation
    "nav.dashboard": "डैशबोर्ड",
    "nav.internships": "इंटर्नशिप ब्राउज़ करें",
    "nav.profile": "प्रोफाइल",
    "nav.history": "इतिहास",
    "nav.logout": "लॉगआउट",
    "nav.notifications": "सूचनाएं",

    // Dashboard
    "dashboard.welcome": "वापसी पर स्वागत है",
    "dashboard.recommendations": "आपके लिए सुझाव",
    "dashboard.history": "आवेदन इतिहास",
    "dashboard.stats.matches": "नए मैच",
    "dashboard.stats.saved": "सेव किए गए",
    "dashboard.stats.applied": "आवेदन किए गए",
    "dashboard.recent.activity": "हाल की गतिविधि",
    "dashboard.no.activity": "कोई हाल की गतिविधि नहीं",

    // Chatbot
    "chatbot.help": "मदद चाहिए?",
    "chatbot.greeting": "नमस्ते! मैं आपको सही इंटर्नशिप खोजने में मदद करने के लिए यहाँ हूँ। मैं आपकी कैसे सहायता कर सकता हूँ?",
    "chatbot.assistant": "AI सहायक",
    "chatbot.help.description": "इंटर्नशिप खोजने में आपकी मदद के लिए यहाँ है",
    "chatbot.placeholder": "इंटर्नशिप के बारे में कुछ भी पूछें...",
    "chatbot.popup.title": "पीएम इंटर्नसेतु में आपका स्वागत है!",
    "chatbot.popup.message": "क्या आप व्यक्तिगत इंटर्नशिप सुझाव पाने के लिए हमारे AI सहायक से चैट करना चाहेंगे?",
    "chatbot.popup.yes": "हाँ, चैट करते हैं!",
    "chatbot.popup.no": "बाद में शायद",
    "chatbot.popup.dont.show": "यह फिर से न दिखाएं",

    // Common
    "common.loading": "लोड हो रहा है...",
    "common.search": "खोजें",
    "common.filter": "फिल्टर",
    "common.all": "सभी",
    "common.yes": "हाँ",
    "common.no": "नहीं",
    "common.save": "सेव करें",
    "common.cancel": "रद्द करें",
    "common.edit": "संपादित करें",
    "common.delete": "हटाएं",
    "common.view": "देखें",
    "common.close": "बंद करें",
    "common.back": "वापस",
    "common.next": "अगला",
    "common.previous": "पिछला",
    "common.submit": "जमा करें",
    "common.refresh": "रीफ्रेश करें",
  },
  ta: {
    // App basics
    "app.title": "பிரதமர் இன்டர்ன்செது",
    "app.subtitle": "உங்கள் சரியான பயிற்சியைக் கண்டறியுங்கள்",
    "app.description": "இந்தியா முழுவதும் உள்ள இளைஞர்களுக்கான AI-இயங்கும் பயிற்சி பரிந்துரைகள்",

    // Authentication
    "auth.login": "உள்நுழைவு",
    "auth.signup": "பதிவு செய்யுங்கள்",
    "auth.email": "மின்னஞ்சல்",
    "auth.password": "கடவுச்சொல்",
    "auth.name": "முழு பெயர்",
    "auth.phone": "தொலைபேசி எண்",
    "auth.location": "இடம்",
    "auth.age": "வயது",
    "auth.education": "கல்வி",
    "auth.login.button": "உள்நுழையுங்கள்",
    "auth.signup.button": "கணக்கை உருவாக்குங்கள்",
    "auth.switch.login": "ஏற்கனவே கணக்கு உள்ளதா? உள்நுழையுங்கள்",
    "auth.switch.signup": "கணக்கு இல்லையா? பதிவு செய்யுங்கள்",
    "auth.welcome.back": "மீண்டும் வரவேற்கிறோம்! தொடர உள்நுழையுங்கள்.",
    "auth.create.account": "தனிப்பயனாக்கப்பட்ட பயிற்சி பரிந்துரைகளைப் பெற உங்கள் கணக்கை உருவாக்குங்கள்.",

    // Navigation
    "nav.dashboard": "டாஷ்போர்டு",
    "nav.internships": "பயிற்சிகளை உலாவுங்கள்",
    "nav.profile": "சுயவிவரம்",
    "nav.history": "வரலாறு",
    "nav.logout": "வெளியேறு",
    "nav.notifications": "அறிவிப்புகள்",

    // Dashboard
    "dashboard.welcome": "மீண்டும் வரவேற்கிறோம்",
    "dashboard.recommendations": "உங்களுக்கான பரிந்துரைகள்",
    "dashboard.history": "விண்ணப்ப வரலாறு",
    "dashboard.stats.matches": "புதிய பொருத்தங்கள்",
    "dashboard.stats.saved": "சேமிக்கப்பட்டது",
    "dashboard.stats.applied": "விண்ணப்பித்தது",
    "dashboard.recent.activity": "சமீபத்திய செயல்பாடு",
    "dashboard.no.activity": "சமீபத்திய செயல்பாடு இல்லை",

    // Chatbot
    "chatbot.help": "உதவி தேவையா?",
    "chatbot.greeting": "வணக்கம்! சரியான பயிற்சியைக் கண்டறிய உங்களுக்கு உதவ நான் இங்கே இருக்கிறேன். நான் உங்களுக்கு எப்படி உதவ முடியும்?",
    "chatbot.assistant": "AI உதவியாளர்",
    "chatbot.help.description": "பயிற்சிகளைக் கண்டறிய உங்களுக்கு உதவ இங்கே உள்ளது",
    "chatbot.placeholder": "பயிற்சிகளைப் பற்றி எதையும் கேளுங்கள்...",
    "chatbot.popup.title": "பிரதமர் இன்டர்ன்செது-வில் வரவேற்கிறோம்!",
    "chatbot.popup.message": "தனிப்பயனாக்கப்பட்ட பயிற்சி பரிந்துரைகளைப் பெற எங்கள் AI உதவியாளருடன் அரட்டை அடிக்க விரும்புகிறீர்களா?",
    "chatbot.popup.yes": "ஆம், அரட்டை அடிப்போம்!",
    "chatbot.popup.no": "பின்னர் ஒருவேளை",
    "chatbot.popup.dont.show": "இதை மீண்டும் காட்ட வேண்டாம்",

    // Common
    "common.loading": "ஏற்றுகிறது...",
    "common.search": "தேடுங்கள்",
    "common.filter": "வடிகட்டி",
    "common.all": "அனைத்தும்",
    "common.yes": "ஆம்",
    "common.no": "இல்லை",
    "common.save": "சேமிக்கவும்",
    "common.cancel": "ரத்து செய்யவும்",
    "common.edit": "திருத்தவும்",
    "common.delete": "நீக்கவும்",
    "common.view": "காண்க",
    "common.close": "மூடவும்",
    "common.back": "பின்",
    "common.next": "அடுத்து",
    "common.previous": "முந்தைய",
    "common.submit": "சமர்ப்பிக்கவும்",
    "common.refresh": "புதுப்பிக்கவும்",
  },
  bn: {
    // App basics
    "app.title": "প্রধানমন্ত্রী ইন্টার্নসেতু",
    "app.subtitle": "আপনার নিখুঁত ইন্টার্নশিপ খুঁজুন",
    "app.description": "সারা ভারতের যুবকদের জন্য AI-চালিত ইন্টার্নশিপ সুপারিশ",

    // Authentication
    "auth.login": "লগইন",
    "auth.signup": "সাইন আপ",
    "auth.email": "ইমেইল",
    "auth.password": "পাসওয়ার্ড",
    "auth.name": "পূর্ণ নাম",
    "auth.phone": "ফোন নম্বর",
    "auth.location": "অবস্থান",
    "auth.age": "বয়স",
    "auth.education": "শিক্ষা",
    "auth.login.button": "সাইন ইন করুন",
    "auth.signup.button": "অ্যাকাউন্ট তৈরি করুন",
    "auth.switch.login": "ইতিমধ্যে অ্যাকাউন্ট আছে? সাইন ইন করুন",
    "auth.switch.signup": "অ্যাকাউন্ট নেই? সাইন আপ করুন",
    "auth.welcome.back": "আবার স্বাগতম! অনুগ্রহ করে চালিয়ে যেতে সাইন ইন করুন।",
    "auth.create.account": "ব্যক্তিগতকৃত ইন্টার্নশিপ সুপারিশ পেতে আপনার অ্যাকাউন্ট তৈরি করুন।",

    // Navigation
    "nav.dashboard": "ড্যাশবোর্ড",
    "nav.internships": "ইন্টার্নশিপ ব্রাউজ করুন",
    "nav.profile": "প্রোফাইল",
    "nav.history": "ইতিহাস",
    "nav.logout": "লগআউট",
    "nav.notifications": "বিজ্ঞপ্তি",

    // Dashboard
    "dashboard.welcome": "আবার স্বাগতম",
    "dashboard.recommendations": "আপনার জন্য সুপারিশ",
    "dashboard.history": "আবেদনের ইতিহাস",
    "dashboard.stats.matches": "নতুন ম্যাচ",
    "dashboard.stats.saved": "সংরক্ষিত",
    "dashboard.stats.applied": "আবেদন করা হয়েছে",
    "dashboard.recent.activity": "সাম্প্রতিক কার্যকলাপ",
    "dashboard.no.activity": "কোন সাম্প্রতিক কার্যকলাপ নেই",

    // Chatbot
    "chatbot.help": "সাহায্য দরকার?",
    "chatbot.greeting": "হ্যালো! আমি আপনাকে নিখুঁত ইন্টার্নশিপ খুঁজে পেতে সাহায্য করতে এখানে আছি। আমি আপনাকে কীভাবে সাহায্য করতে পারি?",
    "chatbot.assistant": "AI সহায়ক",
    "chatbot.help.description": "ইন্টার্নশিপ খুঁজে পেতে আপনাকে সাহায্য করার জন্য এখানে আছে",
    "chatbot.placeholder": "ইন্টার্নশিপ সম্পর্কে যেকোনো কিছু জিজ্ঞাসা করুন...",
    "chatbot.popup.title": "প্রধানমন্ত্রী ইন্টার্নসেতু-তে স্বাগতম!",
    "chatbot.popup.message": "ব্যক্তিগতকৃত ইন্টার্নশিপ সুপারিশ পেতে আমাদের AI সহায়কের সাথে চ্যাট করতে চান?",
    "chatbot.popup.yes": "হ্যাঁ, চ্যাট করি!",
    "chatbot.popup.no": "পরে হয়তো",
    "chatbot.popup.dont.show": "এটি আর দেখাবেন না",

    // Common
    "common.loading": "লোড হচ্ছে...",
    "common.search": "অনুসন্ধান",
    "common.filter": "ফিল্টার",
    "common.all": "সব",
    "common.yes": "হ্যাঁ",
    "common.no": "না",
    "common.save": "সংরক্ষণ করুন",
    "common.cancel": "বাতিল করুন",
    "common.edit": "সম্পাদনা করুন",
    "common.delete": "মুছে ফেলুন",
    "common.view": "দেখুন",
    "common.close": "বন্ধ করুন",
    "common.back": "পিছনে",
    "common.next": "পরবর্তী",
    "common.previous": "পূর্ববর্তী",
    "common.submit": "জমা দিন",
    "common.refresh": "রিফ্রেশ করুন",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState("en")

  useEffect(() => {
    const savedLanguage = localStorage.getItem("pm-internship-language")
    if (savedLanguage && translations[savedLanguage as keyof typeof translations]) {
      setLanguage(savedLanguage)
    }
  }, [])

  const handleSetLanguage = (lang: string) => {
    setLanguage(lang)
    localStorage.setItem("pm-internship-language", lang)
  }

  const t = (key: string): string => {
    const currentTranslations = translations[language as keyof typeof translations]
    return currentTranslations?.[key as keyof typeof currentTranslations] || key
  }

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage: handleSetLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
