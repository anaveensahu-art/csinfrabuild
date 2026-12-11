import { createContext, useContext } from 'react'

export type Language = 0 | 1
export type Booking = {
  kind: 'visit' | 'quote' | 'boq' | 'consultation'
  service?: number
  group?: number
  area?: number
  floors?: number
  details?: string
}
export type DialogMode = Booking | {kind: 'sample'; index: number} | {kind: 'reel'; index: number} | {kind: 'plan'; index: number}
export type SiteState = {
  lang: Language
  setLang: (lang: Language) => void
  t: (en: string, hi: string) => string
  open: (mode: DialogMode | null) => void
}
export const SiteContext = createContext<SiteState | null>(null)
export function useSite() {
  const context = useContext(SiteContext)
  if (!context) throw new Error('The site provider is missing.')
  return context
}

function parsePhone(raw: string) {
  const digits = raw.replace(/\D/g, '')
  const phone = digits.length === 10 ? `91${digits}` : digits
  return {
    phone,
    display: phone.length === 12 ? `+${phone.slice(0, 2)} ${phone.slice(2, 7)} ${phone.slice(7)}` : `+${phone}`,
  }
}

const primaryPhone = parsePhone(import.meta.env.VITE_OFFICE_PHONE || '919770933334')
const secondaryPhone = parsePhone(import.meta.env.VITE_OFFICE_PHONE_2 || '917999157029')
export const contact = {
  phone: primaryPhone.phone,
  displayPhone: primaryPhone.display,
  phones: [primaryPhone, secondaryPhone],
  address: [import.meta.env.VITE_OFFICE_ADDRESS || 'Shop No-18, Stadium Complex, Rajnandgaon, Chhattisgarh', import.meta.env.VITE_OFFICE_ADDRESS_HI || import.meta.env.VITE_OFFICE_ADDRESS || 'शॉप नं. 18, स्टेडियम कॉम्प्लेक्स, राजनांदगांव, छत्तीसगढ़'],
  instagram: `https://www.instagram.com/${(import.meta.env.VITE_INSTAGRAM_HANDLE || 'csinfra.build').replace(/^@/, '')}/reels/`,
}
export const whatsapp = (text: string) => `https://wa.me/${contact.phone}?text=${encodeURIComponent(text)}`
export const inquiry = ['Hello CSInfra Build, I’d like to discuss my plot and home construction plans. Could you help me with the next steps?', 'नमस्ते सीएसइन्फ्रा बिल्ड, मैं अपने प्लॉट और घर के निर्माण के बारे में चर्चा करना चाहता/चाहती हूँ। कृपया आगे की प्रक्रिया बताएँ।']
export const groups = [
  ['Naksha', 'नक्शा'], ['Construction', 'निर्माण'], ['Permission', 'अनुमति'], ['Estimate / Valuation', 'अनुमान / मूल्यांकन'], ['Survey', 'सर्वे'],
]
export const services = [
  {
    title: ['Architectural Planning & Naksha', 'वास्तु योजना और घर का नक्शा'], local: 'घर का नक्शा', group: 0,
    body: ['2D floor plans, 3D house maps, detailed working drawings and Vastu zoning tailored to your plot and budget.', 'आपके प्लॉट और बजट के अनुसार 2D फ्लोर प्लान, 3D नक्शे, विस्तृत वर्किंग ड्रॉइंग और वास्तु ज़ोनिंग।'],
  },
  {
    title: ['Construction & Turnkey Execution', 'निर्माण और टर्नकी प्रोजेक्ट'], local: 'गृह निर्माण', group: 1,
    body: ['From excavation to interiors, with materials, finishes and engineer supervision at every stage.', 'खुदाई से इंटीरियर तक, सामग्री और फिनिशिंग सहित हर चरण में इंजीनियर की निगरानी।'],
  },
  {
    title: ['Structural & Civil Engineering', 'स्ट्रक्चरल और सिविल इंजीनियरिंग'], group: 1,
    body: ['Column grids, footing schedules, beam and slab details for private and government projects.', 'निजी और सरकारी प्रोजेक्ट के लिए कॉलम ग्रिड, फुटिंग शेड्यूल, बीम और स्लैब की डिज़ाइन।'],
  },
  {
    title: ['Estimates & BOQ', 'लागत अनुमान और BOQ'], group: 3,
    body: ['An item-wise bill of quantities from your drawings, with material costs and detailed home loan estimates.', 'आपकी ड्रॉइंग से सामग्री की मदवार मात्रा और लागत का विवरण, साथ में होम लोन के लिए विस्तृत अनुमान।'],
  },
  {
    title: ['Elevation & 3D Visualisation', 'एलिवेशन और 3D विज़ुअलाइज़ेशन'], group: 0,
    body: ['Modern front façades, photorealistic exterior views and 3D interiors before construction begins.', 'निर्माण से पहले आधुनिक फ्रंट फ़साड, वास्तविक जैसे बाहरी दृश्य और 3D इंटीरियर।'],
  },
  {
    title: ['Survey & Site Supervision', 'सर्वे और साइट सुपरविज़न'], group: 4,
    body: ['Total Station measurements, plot cutting, colony layouts and a dedicated site engineer.', 'टोटल स्टेशन से माप, प्लॉट कटिंग, कॉलोनी लेआउट और साइट पर समर्पित इंजीनियर।'],
  },
  {
    title: ['Building Permissions', 'भवन निर्माण अनुमति'], local: 'भवन निर्माण अनुमति', group: 2,
    body: ['Nagar Nigam and Gram Panchayat maps, regularisation (नियमितीकरण) and as-built drawings.', 'नगर निगम और ग्राम पंचायत के अनुमति नक्शे, मौजूदा भवनों का नियमितीकरण और निर्माण के बाद की ड्रॉइंग।'],
  },
  {
    title: ['Valuation & Bank Documentation', 'मूल्यांकन और बैंक दस्तावेज़'], group: 3,
    body: ['Land and building valuation reports and formal estimate documents for home loans.', 'घर के ऋण के लिए ज़मीन और भवन की मूल्यांकन रिपोर्ट और औपचारिक लागत अनुमान दस्तावेज़।'],
  },
  {
    title: ['Residential Interiors', 'आवासीय इंटीरियर'], group: 1,
    body: ['Design and installation of panelled walls, marble and tile floors, timber joinery, modular kitchens and wardrobes.', 'पैनल वाली दीवारें, मार्बल और टाइल फ़्लोरिंग, लकड़ी का काम, मॉड्यूलर किचन और वॉर्डरोब की डिज़ाइन व स्थापना।'],
  },
]
export const plans = [
  { w: 20, d: 40, beds: 1, baths: 1 }, { w: 25, d: 50, beds: 2, baths: 2 },
  { w: 30, d: 40, beds: 2, baths: 2 }, { w: 30, d: 50, beds: 3, baths: 2 },
]
export const stories = [
  { src: 'survey', video: false, title: ['Total Station survey', 'टोटल स्टेशन सर्वे'], body: ['Mapping plot corners and levels before layout work begins.', 'लेआउट से पहले प्लॉट के कोने और स्तर मापना।'] },
  { src: 'walkthrough', video: true, title: ['Site supervision', 'साइट की निगरानी'], body: ['Checking the on-site layout against the working drawings.', 'वर्किंग ड्रॉइंग से साइट लेआउट का मिलान।'] },
  { src: 'rebar', video: false, title: ['Slab reinforcement', 'स्लैब का सरिया'], body: ['Reviewing the placement of steel and concrete cover before pouring.', 'कंक्रीट डालने से पहले सरिए की जगह और कवर की जाँच।'] },
  { src: 'formwork', video: true, title: ['Formwork details', 'शटरिंग का काम'], body: ['Finishing the edge formwork around reinforcement.', 'सरिए के चारों ओर किनारों की शटरिंग तैयार करना।'] },
  { src: 'living', video: false, title: ['Interior finishes', 'इंटीरियर फ़िनिशिंग'], body: ['A finished living space with feature panels, custom joinery and indirect lighting.', 'पैनल, लकड़ी के काम और इनडायरेक्ट लाइटिंग के साथ तैयार बैठक।'] },
]
export const workflow = [
  [['Plot Assessment', 'प्लॉट का आकलन'], ['We measure the land, confirm access, and discuss your family’s needs and budget.', 'हम ज़मीन की माप, पहुँच, आपके परिवार की ज़रूरतों और बजट की समीक्षा करते हैं।']],
  [['Design & Vastu', 'डिज़ाइन और वास्तु'], ['We map rooms, circulation, daylight and Vastu preferences onto your plot.', 'हम आपके प्लॉट पर कमरों, आवाजाही, प्राकृतिक रोशनी और वास्तु की योजना बनाते हैं।']],
  [['Permissions & Working Drawings', 'अनुमति और वर्किंग ड्रॉइंग'], ['We prepare the approval set and coordinate the structural and construction drawings.', 'हम अनुमति के नक्शे तैयार कर स्ट्रक्चरल और निर्माण ड्रॉइंग का समन्वय करते हैं।']],
  [['3D Visualisation', '3D विज़ुअलाइज़ेशन'], ['You review the façade, material palette and interior views before work begins.', 'काम शुरू होने से पहले आप एलिवेशन, सामग्री और इंटीरियर का दृश्य देखते हैं।']],
  [['Item-wise BOQ', 'मदवार BOQ'], ['We list quantities, rates and stage payments so you can review the complete scope.', 'हम मात्रा, दर और चरणवार भुगतान का विवरण देते हैं ताकि आप पूरे काम की जाँच कर सकें।']],
  [['Supervised Construction', 'निगरानी में निर्माण'], ['An engineer checks each construction stage and shares progress and quality updates.', 'इंजीनियर हर चरण की जाँच कर प्रगति और गुणवत्ता के अपडेट भेजता है।']],
  [['Final Handover', 'अंतिम हस्तांतरण'], ['We complete a joint walkthrough, close the snag list, and hand over documents and keys.', 'हम साथ में अंतिम निरीक्षण कर शेष काम पूरा करते हैं और दस्तावेज़ व चाबियाँ सौंपते हैं।']],
]
export const questions = [
  [['How long does Nagar Nigam or Panchayat approval take?', 'नगर निगम या पंचायत की अनुमति में कितना समय लगता है?'], ['For a standard municipal submission, allow roughly 30–60 days for planning purposes, not as a guaranteed deadline. The route depends on your plot, land use and documents. Gram Panchayat review can follow a different schedule. We check with the relevant office before confirming a timeline.', 'सामान्य नगर निगम आवेदन के लिए योजना बनाते समय लगभग 30–60 दिन रखें। यह तय समय सीमा नहीं है। समय प्लॉट, भूमि उपयोग और दस्तावेज़ों पर निर्भर है। ग्राम पंचायत की प्रक्रिया अलग हो सकती है। हम संबंधित कार्यालय से पुष्टि करते हैं।']],
  [['What are the turnkey construction rates per sq. ft.?', 'टर्नकी निर्माण की प्रति वर्ग फुट दर क्या है?'], ['Our calculator uses illustrative allowances of ₹1,750–2,050 for Standard, ₹2,150–2,550 for Premium and ₹2,800–3,600 for Luxury per built-up sq. ft. Land, statutory fees and taxes are excluded. Your written quote depends on soil conditions, design and material selections.', 'कैलकुलेटर में मानक के लिए ₹1,750–2,050, प्रीमियम के लिए ₹2,150–2,550 और लग्ज़री के लिए ₹2,800–3,600 प्रति निर्मित वर्ग फुट के उदाहरण हैं। भूमि, सरकारी शुल्क और कर शामिल नहीं हैं। अंतिम कोटेशन मिट्टी, डिज़ाइन और सामग्री पर निर्भर करता है।']],
  [['Can you renovate an existing home to follow Vastu?', 'क्या मौजूदा घर में वास्तु के अनुसार बदलाव हो सकते हैं?'], ['Yes. We start with the existing floor plan, orientation and a site check. We prioritise non-structural changes to room use, openings and interiors. Any changes to load-bearing elements require an engineer’s review first.', 'हाँ। पहले हम मौजूदा नक्शे, दिशा और साइट का आकलन करते हैं। कमरों के उपयोग, दरवाज़ों और इंटीरियर में बिना संरचना बदले सुधार को प्राथमिकता देते हैं। भार उठाने वाले हिस्सों में बदलाव से पहले इंजीनियर की जाँच ज़रूरी है।']],
  [['Which documents are needed for a bank loan valuation?', 'बैंक ऋण के मूल्यांकन के लिए कौन से दस्तावेज़ चाहिए?'], ['Keep the title deed, property records, approved building plan, permission letter and an itemised construction estimate ready. Your lender may also request an encumbrance record and a report from its empanelled valuer. The bank makes the final approval decision.', 'स्वामित्व दस्तावेज़, संपत्ति रिकॉर्ड, स्वीकृत नक्शा, अनुमति पत्र और मदवार लागत अनुमान तैयार रखें। बैंक भारमुक्ति रिकॉर्ड और अपने पैनल के मूल्यांकनकर्ता की रिपोर्ट भी माँग सकता है। अंतिम स्वीकृति का निर्णय बैंक का है।']],
  [['Can I book just a survey, naksha or estimate?', 'क्या सिर्फ़ सर्वे, नक्शा या अनुमान बुक कर सकता हूँ?'], ['Yes. Each service can be requested separately. Select the service in the booking form and share your plot location and size so we can discuss the right scope.', 'हाँ। हर सेवा अलग से उपलब्ध है। बुकिंग फ़ॉर्म में सेवा चुनें और प्लॉट का स्थान व आकार बताएँ ताकि हम आपके काम पर चर्चा कर सकें।']],
]
export const number = (value: number, digits = 2) => value.toLocaleString('en-IN', { maximumFractionDigits: digits })
export const money = (value: number) => `₹${number(value, 0)}`
