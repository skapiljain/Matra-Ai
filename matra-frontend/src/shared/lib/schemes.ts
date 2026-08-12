export interface MaternalScheme {
  id: string;
  name: string;
  code: string;
  type: 'CENTRAL' | 'STATE';
  benefitAmount: string;
  shortDesc: { en: string; hi: string; kn: string };
  explanation: { en: string; hi: string; kn: string };
  eligibilityCriteria: { en: string; hi: string; kn: string };
  requiredDocuments: string[];
  applicationSteps: { en: string[]; hi: string[]; kn: string[] };
  officialLink: string;
  minWeek?: number;
  maxWeek?: number;
  bplOnly?: boolean;
  maxChildren?: number;
}

export const MATERNAL_SCHEMES: MaternalScheme[] = [
  {
    id: 'pmmvy',
    name: 'Pradhan Mantri Matru Vandana Yojana',
    code: 'PMMVY 2.0',
    type: 'CENTRAL',
    benefitAmount: '₹5,000 – ₹6,000 Direct Cash Transfer',
    shortDesc: {
      en: 'Cash incentive for pregnant women to cover wage loss & nutrition for 1st & 2nd child.',
      hi: 'पहले व दूसरे बच्चे पर मजदूरी की भरपाई और पोषण के लिए ₹5,000-₹6,000 की नकद सहायता।',
      kn: 'ಮೊದಲ ಮತ್ತು ಎರಡನೇ ಮಗುವಿಗೆ ವೇತನ ನಷ್ಟ ಮತ್ತು ಪೋಷಣೆಗಾಗಿ ₹5,000-₹6,000 ನಗದು ನೆರವು.'
    },
    explanation: {
      en: 'PMMVY provides direct cash transfer (DBT) into the mother’s Aadhar-linked bank account in 2 installments upon ANC registration and institutional birth.',
      hi: 'PMMVY के तहत एएनसी पंजीकरण और अस्पताल में प्रसव पर सीधे आधार से जुड़े बैंक खाते में 2 किस्तों में राशि ट्रांसफर की जाती है।',
      kn: 'PMMVY ಅಡಿಯಲ್ಲಿ ತಾಯಿಯ ಆಧಾರ್ ಲಿಂಕ್ ಮಾಡಿದ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ 2 ಕಂತುಗಳಲ್ಲಿ ಹಣ ವರ್ಗಾಯಿಸಲಾಗುತ್ತದೆ.'
    },
    eligibilityCriteria: {
      en: 'Pregnant women aged 19+ for 1st child (₹5,000) or 2nd female child (₹6,000). Must have MCP card & Aadhar.',
      hi: '19 वर्ष से अधिक आयु की गर्भवती महिलाएं। पहला बच्चा (₹5,000) या दूसरी बालिका (₹6,000)।',
      kn: '19+ ವರ್ಷ ವಯಸ್ಸಿನ ಗರ್ಭಿಣಿಯರು. ಮೊದಲ ಮಗು (₹5,000) ಅಥವಾ ಎರಡನೇ ಹೆಣ್ಣು ಮಗು (₹6,000).'
    },
    requiredDocuments: [
      'Mother and Child Protection (MCP) Card',
      'Mother’s Aadhar Card',
      'Aadhar-Linked Bank Account Passbook',
      'Husband’s Aadhar Card / ID Proof'
    ],
    applicationSteps: {
      en: [
        'Register pregnancy at nearest Anganwadi Center or PHC to get MCP card.',
        'Submit PMMVY Form 1A along with Aadhar copy at Anganwadi or online via pmmvy-cas.nic.in.',
        '1st installment (₹3,000) transferred upon ANC registration.',
        '2nd installment (₹2,000/₹3,000) transferred upon birth registration & 1st cycle vaccines.'
      ],
      hi: [
        'MCP कार्ड प्राप्त करने के लिए निकटतम आंगनवाड़ी केंद्र या PHC में पंजीकरण कराएं।',
        'आंगनवाड़ी में आधार की प्रति के साथ PMMVY फॉर्म 1A जमा करें या pmmvy-cas.nic.in पर आवेदन करें।',
        'ANC पंजीकरण पर पहली किस्त (₹3,000) प्राप्त करें।',
        'जन्म पंजीकरण और टीकों के बाद दूसरी किस्त प्राप्त करें।'
      ],
      kn: [
        'MCP ಕಾರ್ಡ್ ಪಡೆಯಲು ಹತ್ತಿರದ ಅಂಗನವಾಡಿ ಅಥವಾ PHC ಯಲ್ಲಿ ನೋಂದಾಯಿಸಿ.',
        'ಅಂಗನವಾಡಿಯಲ್ಲಿ PMMVY ಫಾರ್ಮ್ 1A ಸಲ್ಲಿಸಿ ಅಥವಾ pmmvy-cas.nic.in ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
        'ANC ನೋಂದಣಿಯಲ್ಲಿ 1 ನೇ ಕಂತು (₹3,000) ಪಡೆಯಿರಿ.',
        'ಜನನ ನೋಂದಣಿ ಮತ್ತು ಲಸಿಕೆಗಳ ನಂತರ 2 ನೇ ಕಂತು ಪಡೆಯಿರಿ.'
      ]
    },
    officialLink: 'https://pmmvy-cas.nic.in',
    maxChildren: 2
  },
  {
    id: 'jsy',
    name: 'Janani Suraksha Yojana',
    code: 'JSY',
    type: 'CENTRAL',
    benefitAmount: '₹1,400 (Rural) / ₹1,000 (Urban) + ASHA Support',
    shortDesc: {
      en: 'Safe delivery cash assistance to reduce maternal and neonatal mortality.',
      hi: 'मातृ एवं शिशु मृत्यु दर घटाने हेतु अस्पताल में सुरक्षित प्रसव पर नकद सहायता।',
      kn: 'ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಸುರಕ್ಷಿತ ಹೆರಿಗೆಗಾಗಿ ನಗದು ನೆರವು.'
    },
    explanation: {
      en: 'JSY integrates cash assistance with antenatal care and institutional delivery in government or accredited private hospitals, facilitated by ASHA workers.',
      hi: 'JSY आशा कार्यकर्ताओं के माध्यम से सरकारी या मान्यता प्राप्त अस्पतालों में प्रसव पर नकद सहायता प्रदान करता है।',
      kn: 'JSY ಯೋಜನೆಯು ಆಶಾ ಕಾರ್ಯಕರ್ತರ ಮೂಲಕ ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಹೆರಿಗೆಗೆ ನಗದು ನೆರವು ನೀಡುತ್ತದೆ.'
    },
    eligibilityCriteria: {
      en: 'All BPL/SC/ST pregnant women delivering at public health centers.',
      hi: 'सरकारी स्वास्थ्य केंद्रों में प्रसव कराने वाली सभी BPL/SC/ST गर्भवती महिलाएं।',
      kn: 'ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಹೆರಿಗೆಯಾಗುವ ಎಲ್ಲಾ BPL/SC/ST ಗರ್ಭಿಣಿಯರು.'
    },
    requiredDocuments: [
      'BPL Card / SC-ST Caste Certificate',
      'MCP Card with ANC Records',
      'Aadhar Card & Bank Details'
    ],
    applicationSteps: {
      en: [
        'Inform assigned ASHA worker upon onset of labor.',
        'Get admitted to Government Primary Health Center (PHC) or District Hospital.',
        'Cash assistance disbursed directly upon discharge or via Aadhar DBT.'
      ],
      hi: [
        'प्रसव पीड़ा शुरू होने पर अपनी आशा कार्यकर्ता को सूचित करें।',
        'सरकारी प्राथमिक स्वास्थ्य केंद्र (PHC) या जिला अस्पताल में भर्ती हों।',
        'अस्पताल से छुट्टी के समय या बैंक खाते में नकद राशि प्राप्त करें।'
      ],
      kn: [
        'ಹೆರಿಗೆ ನೋವು ಪ್ರಾರಂಭವಾದಾಗ ನಿಮ್ಮ ಆಶಾ ಕಾರ್ಯಕರ್ತರಿಗೆ ತಿಳಿಸಿ.',
        'ಸರ್ಕಾರಿ ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ಕೇಂದ್ರ (PHC) ಅಥವಾ ಜಿಲ್ಲಾ ಆಸ್ಪತ್ರೆಗೆ ದಾಖಲಾಗಿ.',
        'ಆಸ್ಪತ್ರೆಯಿಂದ ಬಿಡುಗಡೆಯಾಗುವಾಗ ನಗದು ಹಣವನ್ನು ಪಡೆಯಿರಿ.'
      ]
    },
    officialLink: 'https://nhm.gov.in',
    bplOnly: true
  },
  {
    id: 'jssk',
    name: 'Janani Shishu Suraksha Karyakram',
    code: 'JSSK',
    type: 'CENTRAL',
    benefitAmount: '100% Free Cashless Delivery & Free Transport',
    shortDesc: {
      en: 'Zero-expense delivery, free drugs, diagnostics, blood, & transport for mother & newborn.',
      hi: 'माता और नवजात शिशु के लिए 100% मुफ्त प्रसव, दवाएं, टेस्ट, खून और एम्बुलेंस सुविधा।',
      kn: 'ತಾಯಿ ಮತ್ತು ನವಜಾತ ಶಿಶುವಿಗೆ 100% ಉಚಿತ ಹೆರಿಗೆ, ಔಷಧಿಗಳು, ಪರೀಕ್ಷೆಗಳು ಮತ್ತು ಆಂಬ್ಯುಲೆನ್ಸ್.'
    },
    explanation: {
      en: 'JSSK guarantees completely cashless delivery including C-Sections, free medicines, free lab tests, free diet during hospital stay, and free 108 ambulance drop back home.',
      hi: 'JSSK सिजेरियन सहित 100% मुफ्त प्रसव, दवाएं, टेस्ट, भोजन और घर तक मुफ्त 108 एम्बुलेंस ड्रॉप प्रदान करता है।',
      kn: 'JSSK ಉಚಿತ ಸಿಸೇರಿಯನ್ ಹೆರಿಗೆ, ಉಚಿತ ಔಷಧಿಗಳು, ಪರೀಕ್ಷೆಗಳು, ಆಹಾರ ಮತ್ತು ಮನೆಗೆ ಉಚಿತ 108 ಆಂಬ್ಯುಲೆನ್ಸ್ ಒದಗಿಸುತ್ತದೆ.'
    },
    eligibilityCriteria: {
      en: 'Universal coverage: Available to ALL pregnant women & sick newborns accessing public health institutions.',
      hi: 'सभी गर्भवती महिलाओं और बीमार नवजात शिशुओं के लिए 100% लागू।',
      kn: 'ಎಲ್ಲಾ ಗರ್ಭಿಣಿಯರು ಮತ್ತು ಕಾಯಿಲೆಯಿಂದ ಬಳಲುತ್ತಿರುವ ನವಜಾತ ಶಿಶುಗಳಿಗೆ ಸಂಪೂರ್ಣ ಉಚಿತ.'
    },
    requiredDocuments: [
      'MCP Card',
      'Patient Identity Card'
    ],
    applicationSteps: {
      en: [
        'Visit any Government Hospital or CHC/PHC for ANC checkup or delivery.',
        'Show your MCP card; all medicines, blood, and tests will be provided free of cost.',
        'Avail free 108 ambulance for transport from home to hospital and back.'
      ],
      hi: [
        'प्रसव या जांच के लिए किसी भी सरकारी अस्पताल में जाएं।',
        'अपना MCP कार्ड दिखाएं; सभी दवाएं और टेस्ट मुफ्त दिए जाएंगे।',
        'अस्पताल जाने और वापस आने के लिए मुफ्त 108 एम्बुलेंस का उपयोग करें।'
      ],
      kn: [
        'ತಪಾಸಣೆ ಅಥವಾ ಹೆರಿಗೆಗೆ ಯಾವುದೇ ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗೆ ಭೇಟಿ ನೀಡಿ.',
        'ನಿಮ್ಮ MCP ಕಾರ್ಡ್ ತೋರಿಸಿ; ಎಲ್ಲಾ ಔಷಧಿಗಳು ಉಚಿತವಾಗಿ ಸಿಗಲಿವೆ.',
        'ಉಚಿತ 108 ಆಂಬ್ಯುಲೆನ್ಸ್ ಸೇವೆಯನ್ನು ಬಳಸಿ.'
      ]
    },
    officialLink: 'https://nhm.gov.in/jssk'
  },
  {
    id: 'pmsma',
    name: 'Pradhan Mantri Surakshit Matritva Abhiyan',
    code: 'PMSMA',
    type: 'CENTRAL',
    benefitAmount: 'Free Specialist ANC Checkup & Scan on 9th of Every Month',
    shortDesc: {
      en: 'Free health checkups & ultrasound by OB-GYN specialists every 9th day of the month.',
      hi: 'प्रत्येक माह की 9 तारीख को स्त्री रोग विशेषज्ञों द्वारा मुफ्त स्वास्थ्य जांच व अल्ट्रासाउंड।',
      kn: 'ಪ್ರತಿ ತಿಂಗಳ 9 ನೇ ತಾರೀಖಿನಂದು ಉಚಿತ ತಪಾಸಣೆ ಮತ್ತು ಅಲ್ಟ್ರಾಸೌಂಡ್.'
    },
    explanation: {
      en: 'PMSMA ensures every pregnant woman receives at least one free antenatal health checkup with blood tests, BP check, and ultrasound by a specialist doctor during her 2nd or 3rd trimester.',
      hi: 'PMSMA के तहत दूसरी व तीसरी तिमाही में विशेषज्ञ डॉक्टरों द्वारा खून की जांच, बीपी और मुफ्त अल्ट्रासाउंड किया जाता है।',
      kn: 'PMSMA ಯೋಜನೆಯಡಿಯಲ್ಲಿ ತಜ್ಞ ವೈದ್ಯರಿಂದ ಉಚಿತ ರಕ್ತ ಪರೀಕ್ಷೆ, ಬಿಪಿ ಮತ್ತು ಅಲ್ಟ್ರಾಸೌಂಡ್ ಪರೀಕ್ಷೆ ಮಾಡಲಾಗುತ್ತದೆ.'
    },
    eligibilityCriteria: {
      en: 'All pregnant women in 2nd and 3rd trimester (Gestational Week 13 to 40).',
      hi: 'दूसरी और तीसरी तिमाही की सभी गर्भवती महिलाएं (सप्ताह 13 से 40)।',
      kn: '2 ನೇ ಮತ್ತು 3 ನೇ ತ್ರೈಮಾಸಿಕದ ಎಲ್ಲಾ ಗರ್ಭಿಣಿಯರು (ವಾರ 13 ರಿಂದ 40).'
    },
    requiredDocuments: [
      'MCP Card',
      'Aadhar Card'
    ],
    applicationSteps: {
      en: [
        'Visit your nearest PMSMA designated Government Hospital or PHC on the 9th of any month.',
        'Receive free specialist checkup, blood test, BP check, and ultrasound.',
        'High-risk pregnancies (HRP) are tagged with red stickers for priority ASHA follow-up.'
      ],
      hi: [
        'किसी भी महीने की 9 तारीख को निकटतम सरकारी अस्पताल में जाएं।',
        'मुफ्त विशेषज्ञ जांच, ब्लड टेस्ट और अल्ट्रासाउंड कराएं।',
        'उच्च जोखिम वाले मामलों में लाल स्टीकर लगाकर प्राथमिकता से देखभाल की जाती है।'
      ],
      kn: [
        'ಯಾವುದೇ ತಿಂಗಳ 9 ನೇ ತಾರೀಖಿನಂದು ಹತ್ತಿರದ ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗೆ ಭೇಟಿ ನೀಡಿ.',
        'ಉಚಿತ ತಜ್ಞರ ತಪಾಸಣೆ ಮತ್ತು ಅಲ್ಟ್ರಾಸೌಂಡ್ ಪಡೆಯಿರಿ.',
        'ಹೆಚ್ಚಿನ ಅಪಾಯವಿರುವ ಪ್ರಕರಣಗಳಿಗೆ ವಿಶೇಷ ಕಾಳಜಿ ವಹಿಸಲಾಗುತ್ತದೆ.'
      ]
    },
    officialLink: 'https://pmsma.nhm.gov.in',
    minWeek: 13
  }
];

export function getEligibleSchemes(params: {
  gestationalWeek?: number;
  incomeCategory?: 'BPL' | 'APL';
  childCount?: number;
}): MaternalScheme[] {
  const { gestationalWeek = 24, incomeCategory = 'BPL', childCount = 1 } = params;

  return MATERNAL_SCHEMES.filter((scheme) => {
    if (scheme.minWeek && gestationalWeek < scheme.minWeek) return false;
    if (scheme.maxWeek && gestationalWeek > scheme.maxWeek) return false;
    if (scheme.bplOnly && incomeCategory !== 'BPL') return false;
    if (scheme.maxChildren && childCount > scheme.maxChildren) return false;
    return true;
  });
}
