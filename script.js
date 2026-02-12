// ===== Global Variables =====
let currentLanguage = 'en';
let selectedCrop = '';
let uploadedImage = null;
let speechSynthesis = window.speechSynthesis;
let currentUtterance = null;

// ===== Language Translations =====
const translations = {
    en: {
        voice: "en-US"
    },
    hi: {
        voice: "hi-IN"
    },
    ta: {
        voice: "ta-IN"
    }
};

// ===== Mock Disease Database =====
const diseaseDatabase = {
    rice: {
        name: {
            en: "Rice Blast Disease",
            hi: "चावल ब्लास्ट रोग",
            ta: "அரிசி வெடிப்பு நோய்"
        },
        severity: "medium",
        description: {
            en: "Rice blast is a fungal disease that affects rice plants, causing lesions on leaves, stems, and grains. It thrives in humid conditions and can significantly reduce yield if left untreated.",
            hi: "चावल ब्लास्ट एक कवक रोग है जो चावल के पौधों को प्रभावित करता है, पत्तियों, तनों और अनाज पर घाव पैदा करता है। यह आर्द्र परिस्थितियों में पनपता है और अगर इलाज नहीं किया गया तो उपज को काफी कम कर सकता है।",
            ta: "அரிசி வெடிப்பு என்பது ஒரு பூஞ்சை நோயாகும், இது அரிசி செடிகளை பாதிக்கிறது, இலைகள், தண்டுகள் மற்றும் தானியங்களில் காயங்களை ஏற்படுத்துகிறது. இது ஈரப்பதமான சூழ்நிலையில் வளர்கிறது மற்றும் சிகிச்சையளிக்கப்படாவிட்டால் விளைச்சலை கணிசமாக குறைக்கலாம்."
        },
        treatment: [
            {
                title: { en: "Remove Infected Plants", hi: "संक्रमित पौधों को हटाएं", ta: "பாதிக்கப்பட்ட செடிகளை அகற்றவும்" },
                description: { en: "Immediately remove and destroy severely infected plants to prevent spread", hi: "प्रसार को रोकने के लिए गंभीर रूप से संक्रमित पौधों को तुरंत हटा दें और नष्ट करें", ta: "பரவுவதைத் தடுக்க கடுமையாக பாதிக்கப்பட்ட செடிகளை உடனடியாக அகற்றி அழிக்கவும்" }
            },
            {
                title: { en: "Apply Fungicide", hi: "कवकनाशी लगाएं", ta: "பூஞ்சைக் கொல்லி பயன்படுத்தவும்" },
                description: { en: "Use Tricyclazole or Carbendazim based fungicides as per recommended dosage", hi: "अनुशंसित खुराक के अनुसार ट्राइसाइक्लाज़ोल या कार्बेंडाज़िम आधारित कवकनाशी का उपयोग करें", ta: "பரிந்துரைக்கப்பட்ட அளவின்படி ட்ரைசைக்லாசோல் அல்லது கார்பெண்டாசிம் அடிப்படையிலான பூஞ்சைக் கொல்லிகளைப் பயன்படுத்தவும்" }
            },
            {
                title: { en: "Improve Drainage", hi: "जल निकासी में सुधार करें", ta: "வடிகால் மேம்படுத்தவும்" },
                description: { en: "Ensure proper field drainage to reduce humidity and prevent fungal growth", hi: "नमी को कम करने और कवक वृद्धि को रोकने के लिए उचित क्षेत्र जल निकासी सुनिश्चित करें", ta: "ஈரப்பதத்தை குறைக்கவும் பூஞ்சை வளர்ச்சியைத் தடுக்கவும் சரியான வயல் வடிகால் உறுதி செய்யவும்" }
            }
        ],
        fertilizers: [
            { name: { en: "NPK 20-20-20", hi: "NPK 20-20-20", ta: "NPK 20-20-20" }, dosage: { en: "2kg per acre", hi: "2 किलो प्रति एकड़", ta: "ஏக்கருக்கு 2 கிலோ" } },
            { name: { en: "Zinc Sulfate", hi: "जिंक सल्फेट", ta: "துத்தநாக சல்பேட்" }, dosage: { en: "500g per acre", hi: "500 ग्राम प्रति एकड़", ta: "ஏக்கருக்கு 500 கிராம்" } },
            { name: { en: "Potassium", hi: "पोटेशियम", ta: "பொட்டாசியம்" }, dosage: { en: "1kg per acre", hi: "1 किलो प्रति एकड़", ta: "ஏக்கருக்கு 1 கிலோ" } }
        ]
    },
    wheat: {
        name: {
            en: "Wheat Rust Disease",
            hi: "गेहूं रस्ट रोग",
            ta: "கோதுமை துரு நோய்"
        },
        severity: "high",
        description: {
            en: "Wheat rust is a serious fungal disease that appears as orange-brown pustules on leaves and stems. It can cause significant yield loss and affects grain quality.",
            hi: "गेहूं रस्ट एक गंभीर कवक रोग है जो पत्तियों और तनों पर नारंगी-भूरे रंग के फोड़े के रूप में प्रकट होता है। यह महत्वपूर्ण उपज हानि का कारण बन सकता है और अनाज की गुणवत्ता को प्रभावित करता है।",
            ta: "கோதுமை துரு என்பது ஒரு தீவிர பூஞ்சை நோயாகும், இது இலைகள் மற்றும் தண்டுகளில் ஆரஞ்சு-பழுப்பு நிற கொப்புளங்களாக தோன்றும். இது குறிப்பிடத்தக்க விளைச்சல் இழப்பை ஏற்படுத்தலாம் மற்றும் தானிய தரத்தை பாதிக்கிறது."
        },
        severity: "high",
        treatment: [
            {
                title: { en: "Early Detection", hi: "शीघ्र पहचान", ta: "ஆரம்ப கண்டறிதல்" },
                description: { en: "Monitor fields regularly and identify rust symptoms early for effective control", hi: "प्रभावी नियंत्रण के लिए नियमित रूप से खेतों की निगरानी करें और रस्ट के लक्षणों की जल्दी पहचान करें", ta: "வயல்களை தொடர்ந்து கண்காணித்து, பயனுள்ள கட்டுப்பாட்டுக்காக துரு அறிகுறிகளை ஆரம்பத்தில் அடையாளம் காணவும்" }
            },
            {
                title: { en: "Fungicide Spray", hi: "कवकनाशी स्प्रे", ta: "பூஞ்சைக் கொல்லி தெளிப்பு" },
                description: { en: "Apply Propiconazole or Tebuconazole fungicides at recommended intervals", hi: "अनुशंसित अंतराल पर प्रोपिकोनाज़ोल या टेबुकोनाज़ोल कवकनाशी लगाएं", ta: "பரிந்துரைக்கப்பட்ட இடைவெளியில் ப்ரோபிகோனசோல் அல்லது டெபுகோனசோல் பூஞ்சைக் கொல்லிகளைப் பயன்படுத்தவும்" }
            },
            {
                title: { en: "Resistant Varieties", hi: "प्रतिरोधी किस्में", ta: "எதிர்ப்பு வகைகள்" },
                description: { en: "Plant rust-resistant wheat varieties for long-term disease management", hi: "दीर्घकालिक रोग प्रबंधन के लिए रस्ट-प्रतिरोधी गेहूं की किस्में लगाएं", ta: "நீண்ட கால நோய் மேலாண்மைக்காக துரு-எதிர்ப்பு கோதுமை வகைகளை நடவும்" }
            }
        ],
        fertilizers: [
            { name: { en: "Urea", hi: "यूरिया", ta: "யூரியா" }, dosage: { en: "3kg per acre", hi: "3 किलो प्रति एकड़", ta: "ஏக்கருக்கு 3 கிலோ" } },
            { name: { en: "DAP", hi: "DAP", ta: "DAP" }, dosage: { en: "2kg per acre", hi: "2 किलो प्रति एकड़", ta: "ஏக்கருக்கு 2 கிலோ" } },
            { name: { en: "Sulfur", hi: "सल्फर", ta: "கந்தகம்" }, dosage: { en: "1.5kg per acre", hi: "1.5 किलो प्रति एकड़", ta: "ஏக்கருக்கு 1.5 கிலோ" } }
        ]
    },
    tomato: {
        name: {
            en: "Tomato Late Blight",
            hi: "टमाटर लेट ब्लाइट",
            ta: "தக்காளி தாமத வெடிப்பு"
        },
        severity: "high",
        description: {
            en: "Late blight is a devastating disease caused by Phytophthora infestans. It causes dark lesions on leaves and fruits, leading to rapid plant death if not controlled.",
            hi: "लेट ब्लाइट फाइटोफ्थोरा इन्फेस्टन्स के कारण होने वाली एक विनाशकारी बीमारी है। यह पत्तियों और फलों पर काले घाव पैदा करती है, जिससे नियंत्रित न होने पर पौधे की तेजी से मृत्यु हो जाती है।",
            ta: "தாமத வெடிப்பு என்பது ஃபைட்டோஃப்தோரா இன்ஃபெஸ்டன்ஸால் ஏற்படும் ஒரு அழிவுகரமான நோயாகும். இது இலைகள் மற்றும் பழங்களில் கருமையான காயங்களை ஏற்படுத்துகிறது, கட்டுப்படுத்தப்படாவிட்டால் விரைவான தாவர இறப்புக்கு வழிவகுக்கிறது."
        },
        treatment: [
            {
                title: { en: "Copper Fungicide", hi: "कॉपर कवकनाशी", ta: "செம்பு பூஞ்சைக் கொல்லி" },
                description: { en: "Apply copper-based fungicides preventively before disease onset", hi: "रोग शुरू होने से पहले तांबा-आधारित कवकनाशी निवारक रूप से लगाएं", ta: "நோய் தொடங்குவதற்கு முன் செம்பு அடிப்படையிலான பூஞ்சைக் கொல்லிகளை தடுப்பு முறையில் பயன்படுத்தவும்" }
            },
            {
                title: { en: "Improve Air Circulation", hi: "वायु संचार में सुधार", ta: "காற்று சுழற்சி மேம்படுத்தவும்" },
                description: { en: "Prune plants and maintain proper spacing to reduce humidity", hi: "नमी को कम करने के लिए पौधों की छंटाई करें और उचित दूरी बनाए रखें", ta: "ஈரப்பதத்தை குறைக்க செடிகளை கத்தரித்து சரியான இடைவெளியை பராமரிக்கவும்" }
            },
            {
                title: { en: "Remove Infected Parts", hi: "संक्रमित भागों को हटाएं", ta: "பாதிக்கப்பட்ட பகுதிகளை அகற்றவும்" },
                description: { en: "Cut and destroy all infected leaves and fruits immediately", hi: "सभी संक्रमित पत्तियों और फलों को तुरंत काट दें और नष्ट करें", ta: "அனைத்து பாதிக்கப்பட்ட இலைகள் மற்றும் பழங்களை உடனடியாக வெட்டி அழிக்கவும்" }
            }
        ],
        fertilizers: [
            { name: { en: "NPK 19-19-19", hi: "NPK 19-19-19", ta: "NPK 19-19-19" }, dosage: { en: "2.5kg per acre", hi: "2.5 किलो प्रति एकड़", ta: "ஏக்கருக்கு 2.5 கிலோ" } },
            { name: { en: "Calcium Nitrate", hi: "कैल्शियम नाइट्रेट", ta: "கால்சியம் நைட்ரேட்" }, dosage: { en: "1kg per acre", hi: "1 किलो प्रति एकड़", ta: "ஏக்கருக்கு 1 கிலோ" } },
            { name: { en: "Magnesium Sulfate", hi: "मैग्नीशियम सल्फेट", ta: "மெக்னீசியம் சல்பேட்" }, dosage: { en: "800g per acre", hi: "800 ग्राम प्रति एकड़", ta: "ஏக்கருக்கு 800 கிராம்" } }
        ]
    },
    potato: {
        name: {
            en: "Potato Early Blight",
            hi: "आलू अर्ली ब्लाइट",
            ta: "உருளைக்கிழங்கு ஆரம்ப வெடிப்பு"
        },
        severity: "medium",
        description: {
            en: "Early blight causes dark concentric rings on older leaves. It reduces photosynthesis and can affect tuber quality and yield.",
            hi: "अर्ली ब्लाइट पुरानी पत्तियों पर गहरे संकेंद्रित छल्ले पैदा करती है। यह प्रकाश संश्लेषण को कम करती है और कंद की गुणवत्ता और उपज को प्रभावित कर सकती है।",
            ta: "ஆரம்ப வெடிப்பு பழைய இலைகளில் கருமையான செறிவான வளையங்களை ஏற்படுத்துகிறது. இது ஒளிச்சேர்க்கையை குறைக்கிறது மற்றும் கிழங்கு தரம் மற்றும் விளைச்சலை பாதிக்கலாம்."
        },
        treatment: [
            {
                title: { en: "Fungicide Application", hi: "कवकनाशी अनुप्रयोग", ta: "பூஞ்சைக் கொல்லி பயன்பாடு" },
                description: { en: "Use Mancozeb or Chlorothalonil at 7-10 day intervals", hi: "7-10 दिन के अंतराल पर मैनकोज़ेब या क्लोरोथालोनिल का उपयोग करें", ta: "7-10 நாள் இடைவெளியில் மான்கோசெப் அல்லது குளோரோதலோனில் பயன்படுத்தவும்" }
            },
            {
                title: { en: "Crop Rotation", hi: "फसल चक्र", ta: "பயிர் சுழற்சி" },
                description: { en: "Rotate with non-solanaceous crops to break disease cycle", hi: "रोग चक्र को तोड़ने के लिए गैर-सोलानेसियस फसलों के साथ घुमाएं", ta: "நோய் சுழற்சியை உடைக்க சோலனேசியஸ் அல்லாத பயிர்களுடன் சுழற்சி செய்யவும்" }
            },
            {
                title: { en: "Proper Irrigation", hi: "उचित सिंचाई", ta: "சரியான நீர்ப்பாசனம்" },
                description: { en: "Avoid overhead irrigation to keep foliage dry", hi: "पत्तियों को सूखा रखने के लिए ओवरहेड सिंचाई से बचें", ta: "இலைகளை உலர வைக்க மேல்நிலை நீர்ப்பாசனத்தைத் தவிர்க்கவும்" }
            }
        ],
        fertilizers: [
            { name: { en: "NPK 15-15-15", hi: "NPK 15-15-15", ta: "NPK 15-15-15" }, dosage: { en: "3kg per acre", hi: "3 किलो प्रति एकड़", ta: "ஏக்கருக்கு 3 கிலோ" } },
            { name: { en: "Phosphorus", hi: "फास्फोरस", ta: "பாஸ்பரஸ்" }, dosage: { en: "2kg per acre", hi: "2 किलो प्रति एकड़", ta: "ஏக்கருக்கு 2 கிலோ" } },
            { name: { en: "Boron", hi: "बोरॉन", ta: "போரான்" }, dosage: { en: "500g per acre", hi: "500 ग्राम प्रति एकड़", ta: "ஏக்கருக்கு 500 கிராம்" } }
        ]
    },
    corn: {
        name: {
            en: "Corn Leaf Blight",
            hi: "मक्का पत्ती ब्लाइट",
            ta: "சோள இலை வெடிப்பு"
        },
        severity: "medium",
        description: {
            en: "Northern corn leaf blight creates elongated gray-green lesions on leaves, reducing photosynthetic capacity and grain fill.",
            hi: "उत्तरी मक्का पत्ती ब्लाइट पत्तियों पर लंबे भूरे-हरे घाव बनाती है, जो प्रकाश संश्लेषण क्षमता और अनाज भरने को कम करती है।",
            ta: "வடக்கு சோள இலை வெடிப்பு இலைகளில் நீளமான சாம்பல்-பச்சை காயங்களை உருவாக்குகிறது, ஒளிச்சேர்க்கை திறன் மற்றும் தானிய நிரப்புதலை குறைக்கிறது."
        },
        treatment: [
            {
                title: { en: "Resistant Hybrids", hi: "प्रतिरोधी संकर", ta: "எதிர்ப்பு கலப்பினங்கள்" },
                description: { en: "Plant disease-resistant corn hybrids for better protection", hi: "बेहतर सुरक्षा के लिए रोग-प्रतिरोधी मक्का संकर लगाएं", ta: "சிறந்த பாதுகாப்புக்காக நோய்-எதிர்ப்பு சோள கலப்பினங்களை நடவும்" }
            },
            {
                title: { en: "Timely Fungicide", hi: "समय पर कवकनाशी", ta: "சரியான நேரத்தில் பூஞ்சைக் கொல்லி" },
                description: { en: "Apply fungicides at early disease stages for maximum effectiveness", hi: "अधिकतम प्रभावशीलता के लिए रोग के शुरुआती चरणों में कवकनाशी लगाएं", ta: "அதிகபட்ச செயல்திறனுக்காக ஆரம்ப நோய் நிலைகளில் பூஞ்சைக் கொல்லிகளைப் பயன்படுத்தவும்" }
            },
            {
                title: { en: "Field Sanitation", hi: "क्षेत्र स्वच्छता", ta: "வயல் சுகாதாரம்" },
                description: { en: "Remove crop residues after harvest to reduce disease inoculum", hi: "रोग इनोकुलम को कम करने के लिए कटाई के बाद फसल अवशेष हटा दें", ta: "நோய் தடுப்பூசியை குறைக்க அறுவடைக்குப் பிறகு பயிர் எச்சங்களை அகற்றவும்" }
            }
        ],
        fertilizers: [
            { name: { en: "Nitrogen", hi: "नाइट्रोजन", ta: "நைட்ரஜன்" }, dosage: { en: "4kg per acre", hi: "4 किलो प्रति एकड़", ta: "ஏக்கருக்கு 4 கிலோ" } },
            { name: { en: "Potash", hi: "पोटाश", ta: "பொட்டாஷ்" }, dosage: { en: "2kg per acre", hi: "2 किलो प्रति एकड़", ta: "ஏக்கருக்கு 2 கிலோ" } },
            { name: { en: "Zinc", hi: "जिंक", ta: "துத்தநாகம்" }, dosage: { en: "1kg per acre", hi: "1 किलो प्रति एकड़", ta: "ஏக்கருக்கு 1 கிலோ" } }
        ]
    },
    cotton: {
        name: {
            en: "Cotton Leaf Curl Virus",
            hi: "कपास पत्ती कर्ल वायरस",
            ta: "பருத்தி இலை சுருள் வைரஸ்"
        },
        severity: "high",
        description: {
            en: "Cotton leaf curl virus causes upward curling of leaves, vein thickening, and stunted growth, transmitted by whiteflies.",
            hi: "कपास पत्ती कर्ल वायरस पत्तियों के ऊपर की ओर मुड़ने, नसों के मोटे होने और बौनी वृद्धि का कारण बनता है, जो सफेद मक्खियों द्वारा प्रसारित होता है।",
            ta: "பருத்தி இலை சுருள் வைரஸ் இலைகளின் மேல்நோக்கி சுருட்டுதல், நரம்பு தடித்தல் மற்றும் வளர்ச்சி குன்றுதல் ஆகியவற்றை ஏற்படுத்துகிறது, வெள்ளை ஈக்களால் பரவுகிறது."
        },
        treatment: [
            {
                title: { en: "Whitefly Control", hi: "सफेद मक्खी नियंत्रण", ta: "வெள்ளை ஈ கட்டுப்பாடு" },
                description: { en: "Use systemic insecticides to control whitefly vectors", hi: "सफेद मक्खी वैक्टर को नियंत्रित करने के लिए प्रणालीगत कीटनाशकों का उपयोग करें", ta: "வெள்ளை ஈ திசையன்களை கட்டுப்படுத்த முறையான பூச்சிக்கொல்லிகளைப் பயன்படுத்தவும்" }
            },
            {
                title: { en: "Resistant Varieties", hi: "प्रतिरोधी किस्में", ta: "எதிர்ப்பு வகைகள்" },
                description: { en: "Plant CLCuV-resistant cotton varieties", hi: "CLCuV-प्रतिरोधी कपास किस्में लगाएं", ta: "CLCuV-எதிர்ப்பு பருத்தி வகைகளை நடவும்" }
            },
            {
                title: { en: "Early Sowing", hi: "जल्दी बुवाई", ta: "ஆரம்ப விதைப்பு" },
                description: { en: "Sow early to escape peak whitefly population period", hi: "चरम सफेद मक्खी आबादी अवधि से बचने के लिए जल्दी बोएं", ta: "உச்ச வெள்ளை ஈ மக்கள்தொகை காலத்தைத் தவிர்க்க ஆரம்பத்தில் விதைக்கவும்" }
            }
        ],
        fertilizers: [
            { name: { en: "NPK 12-32-16", hi: "NPK 12-32-16", ta: "NPK 12-32-16" }, dosage: { en: "3kg per acre", hi: "3 किलो प्रति एकड़", ta: "ஏக்கருக்கு 3 கிலோ" } },
            { name: { en: "Urea", hi: "यूरिया", ta: "யூரியா" }, dosage: { en: "2.5kg per acre", hi: "2.5 किलो प्रति एकड़", ta: "ஏக்கருக்கு 2.5 கிலோ" } },
            { name: { en: "Micronutrients", hi: "सूक्ष्म पोषक तत्व", ta: "நுண்ணூட்டச்சத்துக்கள்" }, dosage: { en: "1kg per acre", hi: "1 किलो प्रति एकड़", ta: "ஏக்கருக்கு 1 கிலோ" } }
        ]
    },
    sugarcane: {
        name: {
            en: "Sugarcane Red Rot",
            hi: "गन्ना रेड रॉट",
            ta: "கரும்பு சிவப்பு அழுகல்"
        },
        severity: "high",
        description: {
            en: "Red rot is a serious fungal disease causing reddening and rotting of internal tissues, leading to significant yield losses.",
            hi: "रेड रॉट एक गंभीर कवक रोग है जो आंतरिक ऊतकों के लाल होने और सड़ने का कारण बनता है, जिससे महत्वपूर्ण उपज हानि होती है।",
            ta: "சிவப்பு அழுகல் என்பது ஒரு தீவிர பூஞ்சை நோயாகும், இது உள் திசுக்களின் சிவத்தல் மற்றும் அழுகலை ஏற்படுத்துகிறது, குறிப்பிடத்தக்க விளைச்சல் இழப்புகளுக்கு வழிவகுக்கிறது."
        },
        treatment: [
            {
                title: { en: "Healthy Seed Selection", hi: "स्वस्थ बीज चयन", ta: "ஆரோக்கியமான விதை தேர்வு" },
                description: { en: "Use disease-free setts from healthy mother plants", hi: "स्वस्थ मातृ पौधों से रोग-मुक्त सेट्स का उपयोग करें", ta: "ஆரோக்கியமான தாய் செடிகளிலிருந்து நோய் இல்லாத செட்களைப் பயன்படுத்தவும்" }
            },
            {
                title: { en: "Hot Water Treatment", hi: "गर्म पानी उपचार", ta: "சூடான நீர் சிகிச்சை" },
                description: { en: "Treat setts with hot water at 52°C for 30 minutes before planting", hi: "रोपण से पहले 30 मिनट के लिए 52°C पर गर्म पानी से सेट्स का उपचार करें", ta: "நடவு செய்வதற்கு முன் 30 நிமிடங்களுக்கு 52°C இல் சூடான நீரில் செட்களை சிகிச்சை செய்யவும்" }
            },
            {
                title: { en: "Resistant Varieties", hi: "प्रतिरोधी किस्में", ta: "எதிர்ப்பு வகைகள்" },
                description: { en: "Grow red rot resistant sugarcane varieties", hi: "रेड रॉट प्रतिरोधी गन्ना किस्में उगाएं", ta: "சிவப்பு அழுகல் எதிர்ப்பு கரும்பு வகைகளை வளர்க்கவும்" }
            }
        ],
        fertilizers: [
            { name: { en: "NPK 10-26-26", hi: "NPK 10-26-26", ta: "NPK 10-26-26" }, dosage: { en: "4kg per acre", hi: "4 किलो प्रति एकड़", ta: "ஏக்கருக்கு 4 கிலோ" } },
            { name: { en: "Nitrogen", hi: "नाइट्रोजन", ta: "நைட்ரஜன்" }, dosage: { en: "3kg per acre", hi: "3 किलो प्रति एकड़", ta: "ஏக்கருக்கு 3 கிலோ" } },
            { name: { en: "Iron Sulfate", hi: "आयरन सल्फेट", ta: "இரும்பு சல்பேட்" }, dosage: { en: "1.5kg per acre", hi: "1.5 किलो प्रति एकड़", ta: "ஏக்கருக்கு 1.5 கிலோ" } }
        ]
    },
    soybean: {
        name: {
            en: "Soybean Rust",
            hi: "सोयाबीन रस्ट",
            ta: "சோயாபீன் துரு"
        },
        severity: "medium",
        description: {
            en: "Soybean rust appears as small tan to dark brown lesions on leaves, causing premature defoliation and yield reduction.",
            hi: "सोयाबीन रस्ट पत्तियों पर छोटे तन से गहरे भूरे रंग के घावों के रूप में प्रकट होता है, जो समय से पहले पत्ती गिरने और उपज में कमी का कारण बनता है।",
            ta: "சோயாபீன் துரு இலைகளில் சிறிய பழுப்பு முதல் அடர் பழுப்பு காயங்களாக தோன்றும், முன்கூட்டியே இலை உதிர்தல் மற்றும் விளைச்சல் குறைப்பை ஏற்படுத்துகிறது."
        },
        treatment: [
            {
                title: { en: "Fungicide Spray", hi: "कवकनाशी स्प्रे", ta: "பூஞ்சைக் கொல்லி தெளிப்பு" },
                description: { en: "Apply triazole fungicides at first sign of disease", hi: "रोग के पहले संकेत पर ट्राईज़ोल कवकनाशी लगाएं", ta: "நோயின் முதல் அறிகுறியில் ட்ரையசோல் பூஞ்சைக் கொல்லிகளைப் பயன்படுத்தவும்" }
            },
            {
                title: { en: "Early Planting", hi: "जल्दी रोपण", ta: "ஆரம்ப நடவு" },
                description: { en: "Plant early-maturing varieties to avoid peak disease pressure", hi: "चरम रोग दबाव से बचने के लिए जल्दी परिपक्व होने वाली किस्में लगाएं", ta: "உச்ச நோய் அழுத்தத்தைத் தவிர்க்க ஆரம்பத்தில் முதிர்ச்சியடையும் வகைகளை நடவும்" }
            },
            {
                title: { en: "Monitor Regularly", hi: "नियमित निगरानी", ta: "தொடர்ந்து கண்காணிக்கவும்" },
                description: { en: "Scout fields weekly during reproductive stages", hi: "प्रजनन चरणों के दौरान साप्ताहिक रूप से खेतों की निगरानी करें", ta: "இனப்பெருக்க நிலைகளின் போது வாராந்திர வயல்களை கண்காணிக்கவும்" }
            }
        ],
        fertilizers: [
            { name: { en: "Phosphorus", hi: "फास्फोरस", ta: "பாஸ்பரஸ்" }, dosage: { en: "2.5kg per acre", hi: "2.5 किलो प्रति एकड़", ta: "ஏக்கருக்கு 2.5 கிலோ" } },
            { name: { en: "Potassium", hi: "पोटेशियम", ta: "பொட்டாசியம்" }, dosage: { en: "2kg per acre", hi: "2 किलो प्रति एकड़", ta: "ஏக்கருக்கு 2 கிலோ" } },
            { name: { en: "Molybdenum", hi: "मोलिब्डेनम", ta: "மாலிப்டினம்" }, dosage: { en: "200g per acre", hi: "200 ग्राम प्रति एकड़", ta: "ஏக்கருக்கு 200 கிராம்" } }
        ]
    }
};

// ===== Mock Weather Data =====
const weatherData = {
    condition: {
        en: "Partly Cloudy",
        hi: "आंशिक रूप से बादल",
        ta: "பகுதி மேகமூட்டம்"
    },
    temperature: "28°C",
    humidity: {
        en: "Humidity: 65%",
        hi: "आर्द्रता: 65%",
        ta: "ஈரப்பதம்: 65%"
    },
    advice: [
        {
            en: "Good conditions for spraying pesticides in the morning hours",
            hi: "सुबह के समय कीटनाशकों के छिड़काव के लिए अच्छी स्थिति",
            ta: "காலை நேரங்களில் பூச்சிக்கொல்லிகளை தெளிப்பதற்கு நல்ல நிலைமைகள்"
        },
        {
            en: "Moderate humidity - monitor for fungal diseases",
            hi: "मध्यम आर्द्रता - कवक रोगों की निगरानी करें",
            ta: "மிதமான ஈரப்பதம் - பூஞ்சை நோய்களுக்கு கண்காணிக்கவும்"
        },
        {
            en: "Ensure adequate irrigation as no rain expected this week",
            hi: "इस सप्ताह बारिश की उम्मीद नहीं है इसलिए पर्याप्त सिंचाई सुनिश्चित करें",
            ta: "இந்த வாரம் மழை எதிர்பார்க்கப்படாததால் போதுமான நீர்ப்பாசனத்தை உறுதி செய்யவும்"
        }
    ]
};

// ===== Initialize Page =====
document.addEventListener('DOMContentLoaded', function() {
    // Load saved language preference
    const savedLanguage = localStorage.getItem('language') || 'en';
    currentLanguage = savedLanguage;
    
    const languageSelect = document.getElementById('languageSelect');
    if (languageSelect) {
        languageSelect.value = savedLanguage;
        languageSelect.addEventListener('change', changeLanguage);
        updateLanguage();
    }
    
    // Initialize page-specific functionality
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'analysis.html' || currentPage === '') {
        initializeAnalysisPage();
    } else if (currentPage === 'solution.html') {
        initializeSolutionPage();
    }
});

// ===== Language Functions =====
function changeLanguage(event) {
    currentLanguage = event.target.value;
    localStorage.setItem('language', currentLanguage);
    updateLanguage();
}

function updateLanguage() {
    // Update all elements with language attributes
    document.querySelectorAll('[data-en]').forEach(element => {
        const text = element.getAttribute(`data-${currentLanguage}`);
        if (text) {
            element.textContent = text;
        }
    });
}

// ===== Crop Selection =====
function selectCrop(cropName) {
    selectedCrop = cropName;
    localStorage.setItem('selectedCrop', cropName);
    window.location.href = 'analysis.html';
}

// ===== Analysis Page Functions =====
function initializeAnalysisPage() {
    // Get selected crop from localStorage
    selectedCrop = localStorage.getItem('selectedCrop') || 'rice';
    
    // Display crop name
    const cropNameElement = document.getElementById('cropName');
    if (cropNameElement) {
        cropNameElement.textContent = selectedCrop.charAt(0).toUpperCase() + selectedCrop.slice(1);
    }
    
    // File input handling
    const fileInput = document.getElementById('fileInput');
    const uploadArea = document.getElementById('uploadArea');
    
    if (fileInput && uploadArea) {
        fileInput.addEventListener('change', handleFileSelect);
        
        // Drag and drop functionality
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('drag-over');
        });
        
        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('drag-over');
        });
        
        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('drag-over');
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                handleFile(files[0]);
            }
        });
    }
}

function handleFileSelect(event) {
    const file = event.target.files[0];
    if (file) {
        handleFile(file);
    }
}

function handleFile(file) {
    // Validate file type
    if (!file.type.startsWith('image/')) {
        alert('Please upload an image file');
        return;
    }
    
    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
        alert('File size should be less than 5MB');
        return;
    }
    
    // Read and display image
    const reader = new FileReader();
    reader.onload = function(e) {
        uploadedImage = e.target.result;
        displayImagePreview(e.target.result);
    };
    reader.readAsDataURL(file);
}

function displayImagePreview(imageSrc) {
    const uploadArea = document.getElementById('uploadArea');
    const imagePreview = document.getElementById('imagePreview');
    const previewImage = document.getElementById('previewImage');
    
    if (uploadArea && imagePreview && previewImage) {
        uploadArea.style.display = 'none';
        imagePreview.style.display = 'block';
        previewImage.src = imageSrc;
    }
}

function removeImage() {
    const uploadArea = document.getElementById('uploadArea');
    const imagePreview = document.getElementById('imagePreview');
    const fileInput = document.getElementById('fileInput');
    
    if (uploadArea && imagePreview && fileInput) {
        uploadArea.style.display = 'block';
        imagePreview.style.display = 'none';
        fileInput.value = '';
        uploadedImage = null;
    }
}

function analyzeImage() {
    if (!uploadedImage) {
        alert('Please upload an image first');
        return;
    }
    
    // Save image to localStorage
    localStorage.setItem('uploadedImage', uploadedImage);
    
    // Show loading animation
    const imagePreview = document.getElementById('imagePreview');
    const loadingContainer = document.getElementById('loadingContainer');
    
    if (imagePreview && loadingContainer) {
        imagePreview.style.display = 'none';
        loadingContainer.style.display = 'block';
        
        // Simulate AI analysis with progress bar
        let progress = 0;
        const progressFill = document.getElementById('progressFill');
        const progressText = document.getElementById('progressText');
        
        const interval = setInterval(() => {
            progress += 5;
            if (progressFill) progressFill.style.width = progress + '%';
            if (progressText) progressText.textContent = progress + '%';
            
            if (progress >= 100) {
                clearInterval(interval);
                // Redirect to solution page after analysis
                setTimeout(() => {
                    window.location.href = 'solution.html';
                }, 500);
            }
        }, 100);
    }
}

// ===== Solution Page Functions =====
function initializeSolutionPage() {
    // Get data from localStorage
    selectedCrop = localStorage.getItem('selectedCrop') || 'rice';
    uploadedImage = localStorage.getItem('uploadedImage');
    
    // Get disease data
    const diseaseData = diseaseDatabase[selectedCrop];
    
    if (!diseaseData) {
        console.error('Disease data not found for crop:', selectedCrop);
        return;
    }
    
    // Display disease information
    displayDiseaseInfo(diseaseData);
    
    // Display uploaded image
    const resultImage = document.getElementById('resultImage');
    if (resultImage && uploadedImage) {
        resultImage.src = uploadedImage;
    }
    
    // Display treatment steps
    displayTreatmentSteps(diseaseData.treatment);
    
    // Display fertilizer recommendations
    displayFertilizerRecommendations(diseaseData.fertilizers);
    
    // Display weather information
    displayWeatherInfo();
}

function displayDiseaseInfo(diseaseData) {
    const diseaseName = document.getElementById('diseaseName');
    const severityBadge = document.getElementById('severityBadge');
    const diseaseDescription = document.getElementById('diseaseDescription');
    
    if (diseaseName) {
        diseaseName.textContent = diseaseData.name[currentLanguage];
    }
    
    if (severityBadge) {
        const severityText = {
            en: { low: 'Low', medium: 'Medium', high: 'High' },
            hi: { low: 'कम', medium: 'मध्यम', high: 'उच्च' },
            ta: { low: 'குறைவு', medium: 'நடுத்தர', high: 'உயர்' }
        };
        
        severityBadge.textContent = severityText[currentLanguage][diseaseData.severity];
        severityBadge.className = 'severity-badge ' + diseaseData.severity;
    }
    
    if (diseaseDescription) {
        diseaseDescription.textContent = diseaseData.description[currentLanguage];
    }
}

function displayTreatmentSteps(treatments) {
    const treatmentSteps = document.getElementById('treatmentSteps');
    
    if (!treatmentSteps) return;
    
    treatmentSteps.innerHTML = '';
    
    treatments.forEach((treatment, index) => {
        const stepDiv = document.createElement('div');
        stepDiv.className = 'treatment-step';
        
        stepDiv.innerHTML = `
            <div class="step-icon">${index + 1}</div>
            <div class="step-content">
                <h4>${treatment.title[currentLanguage]}</h4>
                <p>${treatment.description[currentLanguage]}</p>
            </div>
        `;
        
        treatmentSteps.appendChild(stepDiv);
    });
}

function displayFertilizerRecommendations(fertilizers) {
    const fertilizerGrid = document.getElementById('fertilizerGrid');
    
    if (!fertilizerGrid) return;
    
    fertilizerGrid.innerHTML = '';
    
    fertilizers.forEach(fertilizer => {
        const fertilizerDiv = document.createElement('div');
        fertilizerDiv.className = 'fertilizer-item';
        
        fertilizerDiv.innerHTML = `
            <i class="fas fa-flask"></i>
            <h4>${fertilizer.name[currentLanguage]}</h4>
            <p>${fertilizer.dosage[currentLanguage]}</p>
        `;
        
        fertilizerGrid.appendChild(fertilizerDiv);
    });
}

function displayWeatherInfo() {
    const weatherCondition = document.getElementById('weatherCondition');
    const weatherTemp = document.getElementById('weatherTemp');
    const weatherHumidity = document.getElementById('weatherHumidity');
    const weatherAdvice = document.getElementById('weatherAdvice');
    
    if (weatherCondition) {
        weatherCondition.textContent = weatherData.condition[currentLanguage];
    }
    
    if (weatherTemp) {
        weatherTemp.textContent = weatherData.temperature;
    }
    
    if (weatherHumidity) {
        weatherHumidity.textContent = weatherData.humidity[currentLanguage];
    }
    
    if (weatherAdvice) {
        weatherAdvice.innerHTML = '';
        
        weatherData.advice.forEach(advice => {
            const adviceDiv = document.createElement('div');
            adviceDiv.className = 'advice-item';
            
            adviceDiv.innerHTML = `
                <i class="fas fa-info-circle"></i>
                <p>${advice[currentLanguage]}</p>
            `;
            
            weatherAdvice.appendChild(adviceDiv);
        });
    }
}

// ===== Voice Functions =====
function speakAdvice() {
    // Stop any ongoing speech
    if (speechSynthesis.speaking) {
        speechSynthesis.cancel();
    }
    
    // Get disease data
    const diseaseData = diseaseDatabase[selectedCrop];
    if (!diseaseData) return;
    
    // Construct advice text
    let adviceText = '';
    
    if (currentLanguage === 'en') {
        adviceText = `Disease detected: ${diseaseData.name.en}. `;
        adviceText += `Severity: ${diseaseData.severity}. `;
        adviceText += `${diseaseData.description.en} `;
        adviceText += `Treatment recommendations: `;
        diseaseData.treatment.forEach((treatment, index) => {
            adviceText += `${index + 1}. ${treatment.title.en}. ${treatment.description.en}. `;
        });
    } else if (currentLanguage === 'hi') {
        adviceText = `रोग का पता चला: ${diseaseData.name.hi}। `;
        adviceText += `गंभीरता: ${diseaseData.severity}। `;
        adviceText += `${diseaseData.description.hi} `;
        adviceText += `उपचार सिफारिशें: `;
        diseaseData.treatment.forEach((treatment, index) => {
            adviceText += `${index + 1}. ${treatment.title.hi}। ${treatment.description.hi}। `;
        });
    } else if (currentLanguage === 'ta') {
        adviceText = `நோய் கண்டறியப்பட்டது: ${diseaseData.name.ta}. `;
        adviceText += `தீவிரம்: ${diseaseData.severity}. `;
        adviceText += `${diseaseData.description.ta} `;
        adviceText += `சிகிச்சை பரிந்துரைகள்: `;
        diseaseData.treatment.forEach((treatment, index) => {
            adviceText += `${index + 1}. ${treatment.title.ta}. ${treatment.description.ta}. `;
        });
    }
    
    // Create speech utterance
    currentUtterance = new SpeechSynthesisUtterance(adviceText);
    
    // Set language
    const voices = speechSynthesis.getVoices();
    const languageCode = translations[currentLanguage].voice;
    const voice = voices.find(v => v.lang.startsWith(languageCode.split('-')[0]));
    
    if (voice) {
        currentUtterance.voice = voice;
    }
    
    currentUtterance.lang = languageCode;
    currentUtterance.rate = 0.9;
    currentUtterance.pitch = 1;
    
    // Speak
    speechSynthesis.speak(currentUtterance);
}

function stopSpeaking() {
    if (speechSynthesis.speaking) {
        speechSynthesis.cancel();
    }
}

// Load voices when they become available
if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = () => {
        speechSynthesis.getVoices();
    };
}
