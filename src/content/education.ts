import type { Article } from '../types';

export const articles: Article[] = [
  {
    title: 'Baby blues or something more?',
    paragraphs: ['Baby blues often settle within two weeks. Postpartum depression can begin during the first year after birth, and symptoms may include persistent sadness, anxiety, loss of enjoyment, guilt, trouble sleeping even with an opportunity to rest, and difficulty bonding. If symptoms last beyond two weeks, worsen, or interfere with daily life, contact a clinician. Do not wait two weeks if symptoms are severe or you are struggling.'],
    link: { url: 'https://www.acog.org/womens-health/faqs/postpartum-depression', label: 'ACOG: Postpartum depression ↗' },
  },
  {
    title: 'What treatment and professional support can look like',
    paragraphs: ['A doctor or mental-health professional can assess your symptoms and discuss talking therapies, such as CBT or interpersonal therapy, and medication when appropriate. Discuss breastfeeding, other medicines, your preferences, and local availability with your clinician. Do not start or stop medication based on this app. Self-care and peer support can complement treatment, not replace it.'],
    link: { url: 'https://www.nhs.uk/mental-health/conditions/postnatal-depression/', label: 'NHS: Symptoms and care ↗' },
  },
  {
    title: 'Scary thoughts, psychosis, and urgent help', urgent: true,
    paragraphs: ['Unwanted, distressing thoughts can occur after birth and do not automatically mean you will act on them. Tell a clinician promptly. If you feel you may act, cannot keep yourself or the baby safe, or experience hallucinations, unusual beliefs, severe confusion or extreme agitation, seek emergency care now. Postpartum psychosis is a medical emergency.'],
    link: { url: 'https://www.nhs.uk/mental-health/conditions/post-partum-psychosis/', label: 'NHS: Postpartum psychosis ↗' },
  },
  {
    title: 'Sleep, food, feeding, and the mental load',
    paragraphs: [
      'Ask someone trusted to take over care for a protected rest period where possible. Keep regular food and water accessible. Feeding difficulties deserve practical support from your maternity team or a qualified lactation professional; your wellbeing matters whatever feeding method you use. A baby should sleep on their back on a firm, flat, clear sleep surface. Avoid falling asleep holding a baby on a sofa or chair.',
      'Try a specific request rather than “I need help”: a meal, a household task, a rest break, or company at an appointment. If sleep remains difficult even when you can rest, mention it to your clinician.',
    ],
  },
  {
    title: 'For partners, family, and friends',
    paragraphs: ["Listen without judgement. Avoid “you should be happy” or “just exercise.” Offer concrete help with meals, housework, and baby care, and support access to treatment. Check on the parent's wellbeing, not only the baby's. If safety is at risk, stay with them, arrange safe care for the baby, and contact emergency services."],
  },
  {
    title: 'Prepare for a care appointment',
    items: [
      'Describe when symptoms began and how they affect daily life, sleep and feeding.',
      'Mention anxiety, unwanted thoughts, medications, and any previous mental-health treatment.',
      'Ask about therapy, treatment options, breastfeeding considerations, follow-up, and what to do if symptoms worsen.',
      'Bring a trusted person if helpful. Sharing your journal is entirely your choice.',
    ],
  },
];
