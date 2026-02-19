import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";
import property1 from "@/assets/property-1.jpg";
import property3 from "@/assets/property-3.jpg";

export interface BlogPost {
  slug: string;
  image: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  author: string;
  readTime: string;
  body: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "property-investment-indore",
    image: blog1,
    title: "इंदौर में प्रॉपर्टी निवेश के 5 बेहतरीन क्षेत्र",
    date: "15 Jan 2025",
    category: "Investment",
    excerpt: "इंदौर में रियल एस्टेट निवेश के लिए सबसे अच्छे क्षेत्रों की जानकारी...",
    author: "Shree Rajvansh Team",
    readTime: "5 min read",
    body: [
      "इंदौर में रियल एस्टेट निवेश के लिए सबसे अच्छे क्षेत्रों की जानकारी हर निवेशक के लिए जरूरी है। शहर का विकास लगातार बढ़ रहा है और कुछ क्षेत्र विशेष रूप से निवेश के लिए उपयुक्त साबित हो रहे हैं।",
      "विजय नगर इंदौर का एक प्रमुख आवासीय और वाणिज्यिक क्षेत्र है। यहाँ कनेक्टिविटी अच्छी है और सामाजिक सुविधाएँ पास में मिल जाती हैं। पिछले कुछ वर्षों में यहाँ प्रॉपर्टी की कीमतों में स्थिर वृद्धि देखी गई है।",
      "सुप्रीम एरिया और आसपास के लोकेशन रेंटल और सेल दोनों के लिए अच्छे माने जाते हैं। यहाँ आप बजट के अनुसार 2BHK से लेकर विला तक ढूंढ सकते हैं। बुनियादी ढाँचा बेहतर हो रहा है जिससे भविष्य में और अपसाइड की संभावना है।",
      "रौंदा और भानवरी जैसे आउटस्कर्ट क्षेत्र प्लॉट निवेश के लिए लोकप्रिय हैं। यहाँ रेट अपेक्षाकृत कम हैं और लॉन्ग टर्म में अच्छा रिटर्न मिलने की उम्मीद रहती है। निवेश से पहले RERA रजिस्ट्रेशन और क्लियर टाइटल ज़रूर चेक करें।",
      "निवेश के समय लोकेशन, बिल्डर की रिप्यूटेशन, और मार्केट ट्रेंड को ध्यान में रखें। Shree Rajvansh Real Estate आपको इंदौर में सही प्रॉपर्टी चुनने में पूरी मदद करता है।",
    ],
  },
  {
    slug: "home-loan-tips",
    image: blog2,
    title: "होम लोन लेते समय इन बातों का रखें ध्यान",
    date: "10 Jan 2025",
    category: "Finance",
    excerpt: "होम लोन लेने से पहले इन महत्वपूर्ण बातों का ध्यान रखें...",
    author: "Shree Rajvansh Team",
    readTime: "6 min read",
    body: [
      "होम लोन लेने से पहले इन महत्वपूर्ण बातों का ध्यान रखें। सही प्लानिंग और जानकारी से आप लोन को आसानी से मैनेज कर सकते हैं और ब्याज पर पैसे बचा सकते हैं।",
      "सबसे पहले अपनी इनकम, एक्सपेंस और एक्जिस्टिंग लोन (अगर कोई है) का सही असेसमेंट करें। बैंक आमतौर पर EMI आपकी मासिक आय के 50–60% से ज्यादा नहीं रखने की सलाह देते हैं।",
      "क्रेडिट स्कोर अच्छा रखें। 750 या उससे ऊपर का स्कोर बेहतर ब्याज दर और जल्दी अप्रूवल में मदद करता है। लोन लेने से कुछ महीने पहले अपना CIBIL चेक करवा लें।",
      "कई बैंक और NBFC से कोटेशन लें। ब्याज दर, प्रोसेसिंग फीस, और प्री-पेमेंट चार्जेस की तुलना करें। थोड़ा रिसर्च करने से आप सालों में लाखों रुपये बचा सकते हैं।",
      "डाउन पेमेंट जितना संभव हो उतना ज्यादा दें। इससे लोन अमाउंट और ब्याज कम होगा। साथ ही लोन की शर्तें, टेन्योर और फ्लोटिंग vs फिक्स्ड रेट का फायदा-नुकसान समझ लें।",
      "अपनी प्रॉपर्टी और लोन डॉक्यूमेंट्स की जाँच के लिए कानूनी एक्सपर्ट की मदद लें। Shree Rajvansh Real Estate होम लोन और प्रॉपर्टी चुनाव दोनों में आपकी मदद करता है।",
    ],
  },
  {
    slug: "3bhk-vs-2bhk",
    image: property1,
    title: "3BHK vs 2BHK: कौन सा फ्लैट खरीदें?",
    date: "5 Jan 2025",
    category: "Guide",
    excerpt: "अपनी जरूरत के अनुसार सही फ्लैट का चुनाव कैसे करें...",
    author: "Shree Rajvansh Team",
    readTime: "4 min read",
    body: [
      "अपनी जरूरत के अनुसार सही फ्लैट का चुनाव कैसे करें — यह सवाल हर खरीदार के मन में होता है। 2BHK और 3BHK दोनों के अपने फायदे हैं; फैसला परिवार की साइज़, बजट और भविष्य की प्लानिंग पर निर्भर करता है।",
      "2BHK उन परिवारों के लिए आदर्श है जिनकी संख्या कम है (2–4 सदस्य) या जो पहली बार घर खरीद रहे हैं। बजट कम रहता है, EMI आसानी से मैनेज होती है, और मेंटेनेंस भी कम। छोटे शहरों या सिंगल अर्नर के लिए 2BHK पहली पसंद हो सकता है।",
      "3BHK चुनें अगर परिवार बड़ा है, बच्चे बड़े हो रहे हैं, या आप घर से काम करते हैं और एक कमरा ऑफिस के लिए चाहिए। गेस्ट रूम की जरूरत हो तो भी 3BHK बेहतर है। लॉन्ग टर्म में एक एक्स्ट्रा बेडरूम रीसेल वैल्यू और कम्फर्ट दोनों बढ़ाता है।",
      "कीमत और लोकेशन के हिसाब से इंदौर में 2BHK और 3BHK की कीमतों में काफी अंतर हो सकता है। अपनी मासिक क्षमता देखकर डाउन पेमेंट और EMI प्लान करें।",
      "अंत में, अपनी लाइफस्टाइल और अगले 5–10 साल की प्लानिंग को ध्यान में रखें। शॉर्ट टर्म में 2BHK ले सकते हैं, लेकिन अगर बच्चे या पैरेंट्स के साथ रहने की योजना है तो 3BHK सही रहेगा। Shree Rajvansh पर आप दोनों तरह के ऑप्शन देख और तुलना कर सकते हैं।",
    ],
  },
  {
    slug: "commercial-property-tips-2025",
    image: property3,
    title: "Commercial Property Investment Tips 2025",
    date: "1 Jan 2025",
    category: "Commercial",
    excerpt: "Key tips for investing in commercial real estate in Indore this year...",
    author: "Shree Rajvansh Team",
    readTime: "5 min read",
    body: [
      "Investing in commercial real estate in Indore in 2025 requires a clear strategy and local market knowledge. Here are practical tips to help you make informed decisions.",
      "Location remains the top factor. Areas with good connectivity, upcoming infrastructure, and business activity tend to give better rental yields and capital appreciation. Vijay Nagar, Super Corridor, and emerging commercial belts are worth evaluating.",
      "Check the builder's track record and RERA registration. Commercial projects often have longer gestation periods; choose developers with a history of timely delivery and transparent documentation.",
      "Understand the difference between lease and outright purchase. Lease can offer lower initial outlay and flexibility; outright purchase gives ownership and long-term control. Align the structure with your investment horizon and tax planning.",
      "Rental yield and occupancy rates matter more than just capital value. A slightly lower-priced property with a stable tenant and long lease can be better than a high-value asset with vacancy risk.",
      "Finally, partner with a local expert who knows Indore's commercial market. Shree Rajvansh Real Estate helps investors with site visits, legal checks, and negotiation so you can invest with confidence.",
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getRelatedPosts(currentSlug: string, limit = 3): BlogPost[] {
  return blogPosts.filter((p) => p.slug !== currentSlug).slice(0, limit);
}
