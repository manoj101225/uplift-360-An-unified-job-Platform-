import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        fallbackLng: 'en',
        debug: false,
        interpolation: {
            escapeValue: false,
        },
        resources: {
            en: {
                translation: {
                    nav: {
                        jobs: "Jobs",
                        schemes: "Schemes",
                        apps: "My Apps",
                        profile: "Profile",
                        dashboard: "Dashboard",
                        logout: "Logout",
                        login: "Login",
                        get_started: "Get Started"
                    },
                    hero: {
                        tagline: "The Next-Gen Job & Scheme Portal",
                        title: "Apply Smarter, Not Harder",
                        subtitle: "Empowering Your Future.",
                        description: "A centralized platform for private software jobs and government schemes. Integrated with AI Resume Analysis and Eligibility Verification.",
                        explore_jobs: "Explore Jobs",
                        gov_schemes: "Gov Schemes",
                        hire_talent: "Hire Talent"
                    }
                }
            },
            hi: {
                translation: {
                    nav: {
                        jobs: "नौकरियां",
                        schemes: "योजनाएं",
                        apps: "मेरे आवेदन",
                        profile: "प्रोफ़ाइल",
                        dashboard: "डैशबोर्ड",
                        logout: "लॉगआउट",
                        login: "लॉगिन",
                        get_started: "शुरू करें"
                    },
                    hero: {
                        tagline: "अगली पीढ़ी का जॉब और योजना पोर्टल",
                        title: "स्मार्ट तरीके से आवेदन करें",
                        subtitle: "आपके भविष्य को सशक्त बनाना।",
                        description: "निजी सॉफ्टवेयर नौकरियों और सरकारी योजनाओं के लिए एक केंद्रीकृत मंच। AI रिज्यूमे विश्लेषण और पात्रता सत्यापन के साथ एकीकृत।",
                        explore_jobs: "नौकरियां खोजें",
                        gov_schemes: "सरकारी योजनाएं",
                        hire_talent: "प्रतिभा नियुक्त करें"
                    }
                }
            },
            ta: {
                translation: {
                    nav: {
                        jobs: "வேலைகள்",
                        schemes: "திட்டங்கள்",
                        apps: "எனது விண்ணப்பங்கள்",
                        profile: "சுயவிவரம்",
                        dashboard: "டாஷ்போர்டு",
                        logout: "வெளியேறு",
                        login: "உள்நுழைக",
                        get_started: "தொடங்குங்கள்"
                    },
                    hero: {
                        tagline: "அடுத்த தலைமுறை வேலை மற்றும் திட்ட போர்டல்",
                        title: "புத்திசாலித்தனமாக விண்ணப்பிக்கவும்",
                        subtitle: "உங்கள் எதிர்காலத்தை மேம்படுத்துதல்.",
                        description: "தனியார் மென்பொருள் வேலைகள் மற்றும் அரசுத் திட்டங்களுக்கான ஒரு மையப்படுத்தப்பட்ட தளம். AI விண்ணப்ப ஆய்வு மற்றும் தகுதி சரிபார்ப்புடன் ஒருங்கிணைக்கப்பட்டது.",
                        explore_jobs: "வேலைகளை ஆராயுங்கள்",
                        gov_schemes: "அரசு திட்டங்கள்",
                        hire_talent: "திறமையாளರನ್ನು அமர்த்தவும்"
                    }
                }
            },
            te: {
                translation: {
                    nav: {
                        jobs: "ఉద్యోగాలు",
                        schemes: "పథకాలు",
                        apps: "నా దరఖాస్తులు",
                        profile: "ప్రొఫైల్",
                        dashboard: "డ్యాష్‌బోర్డ్",
                        logout: "లాగ్అవుట్",
                        login: "లాగిన్",
                        get_started: "ప్రారంభించండి"
                    },
                    hero: {
                        tagline: "నెక్స్ట్-జెన్ జాబ్ & స్కీమ్ పోర్టల్",
                        title: "స్మార్ట్‌గా అప్లై చేయండి",
                        subtitle: "మీ భవిష్యత్తును శక్తివంతం చేయడం.",
                        description: "ప్రైవేట్ సాఫ్ట్‌వేర్ ఉద్యోగాలు మరియు ప్రభుత్వ పథకాల కోసం కేంద్రీకృత వేదిక. AI రెజ్యూమ్ విశ్లేషణ మరియు అర్హత ధృవీకరణతో అనుసంధానించబడింది.",
                        explore_jobs: "ఉద్యోగాలను అన్వేషించండి",
                        gov_schemes: "ప్రభుత్వ పథకాలు",
                        hire_talent: "ప్రతిభను నియమించుకోండి"
                    }
                }
            }
        }
    });

export default i18n;
