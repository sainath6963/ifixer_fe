// Keep published versions unchanged: booking consent links back to the accepted text.
// Must match backend/src/modules/repair-bookings/water-damage-policy.ts.
export const WATER_DAMAGE_POLICY_VERSION = '2026-10-06.1';
export const waterDamagePolicy = {
  en: {
    title: 'Water damage policy',
    subtitle: 'Charges, terms & conditions',
    scope: 'These terms apply to water-damaged iPhones. Read them before the device is opened.',
    acceptance:
      'I have read and accept the water damage policy where it applies to my iPhone repair.',
    staffAcceptance:
      'The customer has read and accepted the water damage policy where it applies to their iPhone repair.',
    noticeTitle: 'Important notice',
    notice:
      'In water-damaged iPhones, it is impossible to assess the exact internal damage simply by looking from the outside. Actual damage and faulty components can only be determined after opening the device. Customers must read and accept the following terms before the phone is opened.',
    riskNote:
      'Please note: The risks mentioned below may occur in only 1–2 out of 100 devices; it does not happen to every phone.',
    terms: [
      {
        title: 'Risk of phone turning OFF',
        text: 'Even if a water-damaged phone is currently ON, it may turn completely OFF after opening. This happens because internal moisture/water, when exposed to air, can trigger instant short-circuiting or corrosion on the motherboard. If other parts fail after a few days, it is due to the prior water damage, not because the phone was opened by us.',
      },
      {
        title: 'Hidden internal damage',
        text: 'The exact extent of damage cannot be predicted before opening. After opening the phone, pre-existing internal damage to the Display, Face ID, Touch, Camera, Battery, or other components may become visible.',
      },
      {
        title: 'No guarantee / warranty',
        text: 'There is absolutely no warranty or guarantee that the phone will be repaired or function properly even after thorough cleaning. Water damage repair is entirely risk-based.',
      },
      {
        title: 'Additional parts & charges',
        text: 'If any additional parts need replacement during repair, they will be replaced only after the customer’s approval. Only the cost of the replacement part will be charged, with no separate water damage charge. New faults discovered after opening will attract the respective repair charges.',
      },
      {
        title: 'Future issues',
        text: 'Due to the progressive nature of water damage, the shop will not be responsible if new issues arise in the phone in the future.',
      },
    ],
    gasketTitle: 'Complimentary gasket',
    gasket: 'A new Gasket (Water Seal) will be installed with all water damage repairs.',
    contact: 'Discuss your phone with us',
    book: 'Book a repair',
  },
  mr: {
    title: 'वॉटर डॅमेज पॉलिसी',
    subtitle: 'चार्जेस, अटी व नियम',
    scope: 'या अटी वॉटर डॅमेज झालेल्या iPhone साठी लागू आहेत. फोन ओपन करण्यापूर्वी त्या वाचा.',
    acceptance:
      'माझ्या iPhone रिपेअरला लागू असलेली वॉटर डॅमेज पॉलिसी मी वाचली आहे आणि मान्य करतो/करते.',
    staffAcceptance:
      'ग्राहकाने त्यांच्या iPhone रिपेअरला लागू असलेली वॉटर डॅमेज पॉलिसी वाचली आहे आणि मान्य केली आहे.',
    noticeTitle: 'महत्त्वाची सूचना',
    notice:
      'Water Damage झालेल्या iPhone मध्ये बाहेरून पाहून आतमध्ये नेमके कोणते नुकसान झाले आहे हे सांगणे शक्य नसते. त्यामुळे Phone Open केल्यानंतरच वास्तविक नुकसान व खराब झालेले Parts समजू शकतात. Phone Open करण्यापूर्वी ग्राहकाने खालील अटी व नियम काळजीपूर्वक वाचून मान्य करणे आवश्यक आहे.',
    riskNote:
      'खाली नमूद केलेल्या समस्या या १०० पैकी १ ते २ डिवाइसेसमध्ये येऊ शकतात, सर्वच फोनमध्ये येतील असे नाही.',
    terms: [
      {
        title: 'फोन पूर्णपणे बंद होण्याची शक्यता',
        text: 'फोन वॉटर डॅमेज झाल्यामुळे सध्या चालू (ON) असला, तरी ज्यावेळेस आपण फोन ओपन करतो त्यानंतर तो पूर्णपणे बंद होऊ शकतो. कारण आतमध्ये साचलेला ओलावा किंवा पाणी हवेच्या संपर्कात आल्यामुळे मदरबोर्डवर त्वरित शॉर्ट-सर्किट किंवा गंज (Corrosion) चढू शकतो. जर काही दिवसांनंतर फोनचे इतर पार्ट्स खराब झाले, तर ते आधी झालेल्या वॉटर डॅमेजमुळे असेल, आमच्याकडे फोन ओपन केल्यामुळे नाही.',
      },
      {
        title: 'अंतर्गत लपलेले नुकसान',
        text: 'फोन ओपन करण्यापूर्वी आतमध्ये नक्की किती डॅमेज आहे याचा अंदाज लावता येत नाही. फोन उघडल्यानंतर Display, Face ID, Touch, Camera, Battery किंवा इतर कोणत्याही भागामध्ये आधीपासून असलेले अंतर्गत नुकसान समोर येऊ शकते.',
      },
      {
        title: 'रिपेअरची कोणतीही हमी नाही',
        text: 'फोन पूर्णपणे आणि व्यवस्थित क्लीन केल्यानंतरही तो दुरुस्त होईल किंवा नीट चालू होईल याची कोणतीही वॉरंटी किंवा गॅरंटी दिली जात नाही. वॉटर डॅमेज रिपेअर हे पूर्णपणे रिस्कवर (जोखमीवर) आधारित आहे.',
      },
      {
        title: 'अतिरिक्त पार्ट्स व चार्जेस',
        text: 'रिपेअर दरम्यान कोणताही अतिरिक्त पार्ट बदलण्याची आवश्यकता भासल्यास, ग्राहकाच्या परवानगीनंतरच तो बदलला जाईल आणि ग्राहकाकडून केवळ त्या पार्टचेच चार्जेस घेतले जातील (त्यासाठी वॉटर डॅमेजचे वेगळे चार्जेस लावले जाणार नाहीत). फोन ओपन केल्यानंतर नवीन फॉल्ट्स (दोष) आढळून आल्यास त्याचे संबंधित रिपेअर चार्जेस लागू होतील.',
      },
      {
        title: 'भविष्यातील समस्या',
        text: 'वॉटर डॅमेजचा परिणाम कालांतराने वाढू शकतो. त्यामुळे भविष्यात फोनमध्ये नवीन समस्या उद्भवल्यास दुकान जबाबदार राहणार नाही.',
      },
    ],
    gasketTitle: 'मोफत गॅस्केट',
    gasket: 'सर्व वॉटर डॅमेज रिपेअरमध्ये नवीन Gasket (Water Seal) मोफत बसवले जाईल.',
    contact: 'तुमच्या फोनबद्दल आमच्याशी बोला',
    book: 'रिपेअरसाठी बुकिंग करा',
  },
} as const;

export const waterDamagePolicyVersions: Record<string, typeof waterDamagePolicy> = {
  [WATER_DAMAGE_POLICY_VERSION]: waterDamagePolicy,
};
