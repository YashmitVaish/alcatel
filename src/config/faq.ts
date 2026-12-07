export interface FaqItem {
  id: string;
  q: { en: string; hi: string };
  a: { en: string; hi: string };
  /** Optional in-answer action. */
  action?: "finder";
}

export const faq: FaqItem[] = [
  {
    id: "series",
    q: { en: "Which phones are in the series?", hi: "इस सीरीज़ में कौन-कौन से फ़ोन हैं?" },
    a: {
      en: "Five phones: Model 1 to Model 5. Prices start at ₹8,000 and the series goes up to ₹20,000. Prices are tentative.",
      hi: "पाँच फ़ोन: Model 1 से Model 5 तक। कीमतें ₹8,000 से शुरू होती हैं और सीरीज़ ₹20,000 तक जाती है। कीमतें अस्थायी हैं।",
    },
  },
  {
    id: "choose",
    q: { en: "Which phone should I choose?", hi: "मुझे कौन-सा फ़ोन चुनना चाहिए?" },
    a: {
      en: "Try our Phone Finder. Five quick questions and we'll suggest a model.",
      hi: "हमारा फ़ोन फ़ाइंडर आज़माएँ। पाँच आसान सवाल, और हम आपके लिए एक मॉडल सुझाएँगे।",
    },
    action: "finder",
  },
  {
    id: "nxtpaper",
    q: { en: "Do all five phones have NXTPAPER?", hi: "क्या पाँचों फ़ोन में NXTPAPER है?" },
    a: {
      en: "No. NXTPAPER, Alcatel's patented paper-like matte display built for eye comfort, is available only in Model 5. Models 1–4 use a standard display.",
      hi: "नहीं। NXTPAPER, Alcatel का पेटेंटेड पेपर-जैसा मैट डिस्प्ले जो आँखों के आराम के लिए बनाया गया है, केवल Model 5 में उपलब्ध है। Model 1–4 में स्टैंडर्ड डिस्प्ले है।",
    },
  },
  {
    id: "buy",
    q: { en: "Where can I buy?", hi: "मैं कहाँ से खरीद सकता/सकती हूँ?" },
    a: {
      en: "Online, the series is sold only on Amazon. It will also be available through selected retail partners — details will be shared at launch.",
      hi: "ऑनलाइन, यह सीरीज़ केवल Amazon पर बिकती है। यह चुनिंदा रिटेल पार्टनर्स के ज़रिए भी उपलब्ध होगी — विवरण लॉन्च पर साझा किए जाएँगे।",
    },
  },
  {
    id: "when",
    q: { en: "When does it go on sale?", hi: "बिक्री कब शुरू होगी?" },
    a: { en: "Sales begin around Republic Day 2027.", hi: "बिक्री गणतंत्र दिवस 2027 के आसपास शुरू होगी।" },
  },
  {
    id: "specs",
    q: { en: "What are the exact specifications?", hi: "सटीक स्पेसिफ़िकेशन क्या हैं?" },
    a: {
      en: "Full specifications will be published on the Amazon product pages at launch.",
      hi: "पूरे स्पेसिफ़िकेशन लॉन्च पर Amazon प्रोडक्ट पेजों पर प्रकाशित किए जाएँगे।",
    },
  },
  {
    id: "prices",
    q: { en: "Are the prices final?", hi: "क्या कीमतें अंतिम हैं?" },
    a: {
      en: "The prices shown are tentative and start at the figure shown for each model. Final prices and any offers will be shown on Amazon.",
      hi: "दिखाई गई कीमतें अस्थायी हैं और हर मॉडल के लिए दिखाई गई राशि से शुरू होती हैं। अंतिम कीमतें और कोई भी ऑफ़र Amazon पर दिखाए जाएँगे।",
    },
  },
  {
    id: "made",
    q: { en: "Where are the phones made?", hi: "ये फ़ोन कहाँ बनते हैं?" },
    a: {
      en: "Alcatel is a global brand, and the phones in this series are made in India.",
      hi: "Alcatel एक ग्लोबल ब्रांड है, और इस सीरीज़ के फ़ोन भारत में बनते हैं।",
    },
  },
  {
    id: "service",
    q: { en: "How do I get service?", hi: "मुझे सर्विस कैसे मिलेगी?" },
    a: {
      en: "Alcatel phones are supported by 300+ authorised service centres and 1,000+ trained service staff. A service-centre locator will be available at launch.",
      hi: "Alcatel फ़ोन को 300+ अधिकृत सर्विस सेंटर और 1,000+ प्रशिक्षित सर्विस स्टाफ़ का सहयोग मिलता है। सर्विस-सेंटर लोकेटर लॉन्च पर उपलब्ध होगा।",
    },
  },
  {
    id: "help",
    q: { en: "I've never used a smartphone. Can I get help?", hi: "मैंने कभी स्मार्टफ़ोन इस्तेमाल नहीं किया। क्या मुझे मदद मिल सकती है?" },
    a: {
      en: "Yes. Start with our Getting started guide. Setup help and how-to content will also be available at launch, including in regional languages.",
      hi: "हाँ। हमारी 'शुरुआत करें' गाइड से शुरू करें। सेटअप मदद और कैसे-करें सामग्री भी लॉन्च पर उपलब्ध होगी, क्षेत्रीय भाषाओं में भी।",
    },
  },
];
