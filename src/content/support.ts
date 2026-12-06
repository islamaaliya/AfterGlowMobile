import type { Resource, ResourceCategory } from '../types';

export const resourcesChecked = '5 December 2026';
export const emergency = {
  phone: '112',
  url: 'https://www.mha.gov.in/emergency-response-support-system-erss',
  summary: 'If you might act on thoughts of harming yourself or your baby, cannot stay safe, or have hallucinations, unusual beliefs, severe confusion or extreme agitation,',
  nextSteps: 'Ask a trusted adult to stay with you and care for the baby. Go to the nearest emergency department if you cannot connect. Outside India, call your local emergency number.',
};
export const teleManas = {
  phone: '14416', alternative: '18008914416', alternativeLabel: '1-800-891-4416',
  url: 'https://telemanas.mohfw.gov.in/telemanas-services',
  text: 'Tele-MANAS provides free, 24/7 mental-health support in India. It is not a replacement for emergency response.',
};
export const resources: Resource[] = [
  { title: 'Tele-MANAS', tag: 'INDIA · FREE · 24/7', category: 'india', text: 'Government mental-health counselling and referral support. Ask about language options and a pathway to postpartum mental-health care. Not emergency dispatch.', url: teleManas.url, label: 'Official service ↗', phone: teleManas.phone },
  { title: 'Your maternity team or doctor', tag: 'INDIA · PROFESSIONAL CARE', category: 'india', text: 'Contact your obstetrician, primary-care doctor or a mental-health professional. Ask for a perinatal assessment and referrals. Tele-MANAS can help you find a care pathway; appointment availability and fees vary.', url: 'https://telemanas.mohfw.gov.in/', label: 'Explore referral support ↗' },
  { title: 'PSI online peer-support groups', tag: 'ONLINE · PEER SUPPORT', category: 'peer', text: 'Postpartum Support International offers free, facilitated online support groups. Check eligibility, language, time zones and registration on the provider website. Peer support is not crisis care or a substitute for treatment.', url: 'https://postpartum.net/get-help/psi-online-support-meetings/', label: 'Explore support groups ↗' },
  { title: 'PSI support pathways', tag: 'INTERNATIONAL · RESOURCE DIRECTORY', category: 'peer', text: 'Explore Postpartum Support International’s help hub for support pathways and international resources. Its clinician directory focuses on the US and Canada; verify country coverage rather than assuming India availability.', url: 'https://postpartum.net/get-help/', label: 'Explore international support ↗' },
  { title: 'Understanding postpartum depression', tag: 'ACOG · CLINICAL INFORMATION', category: 'learn', text: 'Learn about symptoms, risk factors and treatment from the American College of Obstetricians and Gynecologists. Treatment availability differs by country; discuss local options with your clinician.', url: 'https://www.acog.org/womens-health/faqs/postpartum-depression', label: 'Read clinical guidance ↗' },
  { title: 'Postnatal depression and recovery', tag: 'NHS · CLINICAL INFORMATION', category: 'learn', text: 'Evidence-based information on symptoms and seeking care. UK service numbers and pathways are UK-specific; use India contacts in this app if you are in India.', url: 'https://www.nhs.uk/mental-health/conditions/postnatal-depression/', label: 'Read symptoms and care ↗' },
];

export const resourceFilters: { value: ResourceCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All support' },
  { value: 'india', label: 'India' },
  { value: 'peer', label: 'Peer support' },
  { value: 'learn', label: 'Clinical information' },
];
export const supportMessages = [
  "I'm having a difficult time emotionally after delivery. Can you check in with me today and help me contact a doctor?",
  'Could you care for the baby while I rest for a short while? I need a break and some support.',
  'Can you help with a meal or a household task this week? It would take some pressure off.',
  "Could you come with me to a postpartum mental-health appointment? I don't want to do it alone.",
];
