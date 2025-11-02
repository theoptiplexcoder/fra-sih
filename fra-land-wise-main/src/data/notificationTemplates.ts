export const languages = {
  odia: 'Odia (ଓଡ଼ିଆ)',
  hindi: 'Hindi (हिंदी)',
  bengali: 'Bengali (বাংলা)',
  telugu: 'Telugu (తెలుగు)',
  tamil: 'Tamil (தமிழ்)',
  english: 'English'
};

export type Language = keyof typeof languages;

export interface NotificationTemplate {
  greeting: string;
  eligibilityMessage: string;
  nextSteps: string;
  contact: string;
  signature: string;
}

export const notificationTemplates: Record<Language, NotificationTemplate> = {
  odia: {
    greeting: 'ନମସ୍କାର {name}!',
    eligibilityMessage: 'ଆପଣଙ୍କ ଜମି ପ୍ରୋଫାଇଲ୍ ଉପରେ ଆଧାରିତ ଭାବେ ଆପଣ {scheme} ପାଇଁ ଯୋଗ୍ୟ ଅଟନ୍ତି।\n\nଯୋଗ୍ୟତା କାରଣ: {reason}',
    nextSteps: 'ପରବର୍ତ୍ତୀ ପଦକ୍ଷେପ:\nଦୟାକରି ଆପଣଙ୍କ ଗ୍ରାମ ପଞ୍ଚାୟତ କାର୍ଯ୍ୟାଳୟକୁ ଯାଇ ଆବେଦନ କରନ୍ତୁ।\nଅନଲାଇନ୍ ଆବେଦନ: {applicationUrl}',
    contact: 'ସହାୟତା ପାଇଁ ଯୋଗାଯୋଗ:\nହେଲ୍ପଲାଇନ୍: 1800-XXX-XXXX\nଇମେଲ୍: support@fra-darpan.gov.in',
    signature: 'ଧନ୍ୟବାଦ,\nFRA-DARPAN ଟିମ୍'
  },
  hindi: {
    greeting: 'नमस्कार {name}!',
    eligibilityMessage: 'आपकी भूमि प्रोफाइल के आधार पर आप {scheme} के लिए पात्र हैं।\n\nपात्रता कारण: {reason}',
    nextSteps: 'अगले कदम:\nकृपया अपने ग्राम पंचायत कार्यालय में जाकर आवेदन करें।\nऑनलाइन आवेदन: {applicationUrl}',
    contact: 'सहायता के लिए संपर्क करें:\nहेल्पलाइन: 1800-XXX-XXXX\nईमेल: support@fra-darpan.gov.in',
    signature: 'धन्यवाद,\nFRA-DARPAN टीम'
  },
  bengali: {
    greeting: 'নমস্কার {name}!',
    eligibilityMessage: 'আপনার জমির প্রোফাইলের উপর ভিত্তি করে আপনি {scheme} এর জন্য যোগ্য।\n\nযোগ্যতার কারণ: {reason}',
    nextSteps: 'পরবর্তী পদক্ষেপ:\nঅনুগ্রহ করে আপনার গ্রাম পঞ্চায়েত অফিসে গিয়ে আবেদন করুন।\nঅনলাইন আবেদন: {applicationUrl}',
    contact: 'সহায়তার জন্য যোগাযোগ করুন:\nহেল্পলাইন: 1800-XXX-XXXX\nইমেল: support@fra-darpan.gov.in',
    signature: 'ধন্যবাদ,\nFRA-DARPAN টিম'
  },
  telugu: {
    greeting: 'నమస్కారం {name}!',
    eligibilityMessage: 'మీ భూమి ప్రొఫైల్ ఆధారంగా మీరు {scheme} కు అర్హులు.\n\nఅర్హత కారణం: {reason}',
    nextSteps: 'తదుపరి దశలు:\nదయచేసి మీ గ్రామ పంచాయితీ కార్యాలయానికి వెళ్లి దరఖాస్తు చేసుకోండి।\nఆన్‌లైన్ దరఖాస్తు: {applicationUrl}',
    contact: 'సహాయం కోసం సంప్రదించండి:\nహెల్ప్‌లైన్: 1800-XXX-XXXX\nఇమెయిల్: support@fra-darpan.gov.in',
    signature: 'ధన్యవాదాలు,\nFRA-DARPAN టీమ్'
  },
  tamil: {
    greeting: 'வணக்கம் {name}!',
    eligibilityMessage: 'உங்கள் நில விவரத்தின் அடிப்படையில் நீங்கள் {scheme} க்கு தகுதியானவர்.\n\nதகுதி காரணம்: {reason}',
    nextSteps: 'அடுத்த படிகள்:\nதயவுசெய்து உங்கள் கிராம பஞ்சாயத்து அலுவலகத்திற்குச் சென்று விண்ணப்பிக்கவும்।\nஆன்லைன் விண்ணப்பம்: {applicationUrl}',
    contact: 'உதவிக்கு தொடர்பு கொள்ளவும்:\nஹெல்ப்லைன்: 1800-XXX-XXXX\nமின்னஞ்சல்: support@fra-darpan.gov.in',
    signature: 'நன்றி,\nFRA-DARPAN குழு'
  },
  english: {
    greeting: 'Hello {name}!',
    eligibilityMessage: 'Based on your land profile, you are eligible for {scheme}.\n\nEligibility Reason: {reason}',
    nextSteps: 'Next Steps:\nPlease visit your Gram Panchayat office to apply.\nOnline Application: {applicationUrl}',
    contact: 'For assistance, contact:\nHelpline: 1800-XXX-XXXX\nEmail: support@fra-darpan.gov.in',
    signature: 'Thank you,\nFRA-DARPAN Team'
  }
};

export interface Notification {
  id: string;
  beneficiaryId: string;
  beneficiaryName: string;
  mobile: string;
  scheme: string;
  language: Language;
  message: string;
  channel: 'SMS' | 'WhatsApp' | 'In-App';
  status: 'Sent' | 'Delivered' | 'Failed' | 'Pending';
  timestamp: Date;
  reason: string;
}

export const generateNotification = (
  beneficiaryName: string,
  scheme: string,
  reason: string,
  language: Language = 'english'
): string => {
  const template = notificationTemplates[language];
  const applicationUrl = 'https://fra-darpan.gov.in/apply';
  
  return `${template.greeting.replace('{name}', beneficiaryName)}

${template.eligibilityMessage.replace('{scheme}', scheme).replace('{reason}', reason)}

${template.nextSteps.replace('{applicationUrl}', applicationUrl)}

${template.contact}

${template.signature}`;
};

// Mock notification storage
export const mockNotifications: Notification[] = [];
