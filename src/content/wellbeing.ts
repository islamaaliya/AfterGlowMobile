import type { Mood, PageId, PracticeId } from '../types';

export const navigation: { id: PageId; icon: string; label: string }[] = [
  { id: 'today', icon: '☼', label: 'My day' },
  { id: 'move', icon: '↗', label: 'Gentle movement' },
  { id: 'breathe', icon: '≈', label: 'Breathe & pause' },
  { id: 'journal', icon: '✎', label: 'My journal' },
  { id: 'support', icon: '♡', label: 'Find support' },
  { id: 'learn', icon: '◷', label: 'Understand & heal' },
];

export const moods: { name: Mood; icon: string; reply: string }[] = [
  { name: 'Overwhelmed', icon: '☁', reply: 'That sounds like a lot to carry. Consider asking someone safe for a break or contacting Tele-MANAS on 14416. If you cannot stay safe, use Get help now.' },
  { name: 'Low', icon: '☂', reply: 'You deserve support, not judgement. Tell someone trusted or contact a clinician; you do not need to wait for things to get worse. If safety is at risk, use Get help now.' },
  { name: 'Mixed', icon: '◐', reply: 'Mixed feelings are allowed. What is one small thing that could make the next hour gentler?' },
  { name: 'Okay', icon: '☀', reply: 'Okay is enough. Rest and support are still yours to ask for.' },
  { name: 'Hopeful', icon: '✧', reply: 'Let that moment be yours, without pressure to feel this way all day.' },
];

export const dayCards: { page: PageId; icon: string; tag: string; title: string; text: string; action: string }[] = [
  { page: 'breathe', icon: '≈', tag: '2 MIN · PAUSE', title: 'A softer breath', text: 'An eyes-open breathing break, with no breath holds.', action: 'Take a moment' },
  { page: 'move', icon: '↗', tag: 'YOUR PACE · MOVE', title: 'Reconnect gently', text: 'Comfort-first movement, not a bounce-back workout.', action: 'Explore movement' },
  { page: 'journal', icon: '✎', tag: 'A FEW WORDS · REFLECT', title: 'Let it out', text: "A space for the things you don't have to tidy up.", action: 'Open my journal' },
];

export const journalPrompts = [
  'What feels heavy today, and what support would help?',
  'One thing I need someone to understand is…',
  'A small moment of relief today was…',
  'What can I let go of for today?',
  'Free writing — no prompt needed',
];

export const recoveryLink = { url: 'https://www.nhs.uk/baby/support-and-services/keeping-fit-and-healthy-with-a-baby/', label: 'NHS recovery guidance ↗' };
export const movementIntro = 'These are optional comfort practices, not a personalised rehabilitation plan or treatment for depression.';
export const recoveryGuidance = 'Recovery varies. After a straightforward birth, gentle movement may be possible when you feel ready. After a caesarean, complications, significant tears, or if you are unsure, ask your maternity team first. Check before strenuous exercise; a six-week check is not automatic clearance for every activity.';
export const recoveryWarnings = 'Stop for pain, dizziness, increased bleeding, pelvic heaviness, or feeling unwell; seek clinical advice. Heavy bleeding, chest pain, fainting or severe breathlessness need urgent medical help.';
export const practiceWarnings = 'Only if comfortable and appropriate for your recovery. Stop for pain, dizziness, increased bleeding, pelvic heaviness, or feeling unwell. You can stop at any time.';
export const practices: Record<PracticeId, { title: string; tag: string; text: string; action: string; seconds: number; instructions: string }> = {
  walk: {
    title: 'A gentle walk', tag: 'OPTIONAL · 2–5 MIN',
    text: 'If comfortable and safe for your recovery, walk slowly at home or nearby. Start short, rest whenever you want, and increase gradually only if comfortable.',
    action: 'Open gentle walk', seconds: 120,
    instructions: 'Walk slowly on a safe, level surface if comfortable. Keep the pace easy enough to talk. This two-minute timer is optional: stopping early is fine.',
  },
  shoulders: {
    title: 'Shoulder release', tag: 'OPTIONAL · 1 MIN',
    text: 'Sit supported. Let your shoulders soften and make a few small, comfortable rolls. Avoid pulling, deep stretching or movement that strains an incision.',
    action: 'Open shoulder release', seconds: 60,
    instructions: 'Sit with your back supported. Relax your jaw and shoulders. Try a few small shoulder rolls in a comfortable range, resting between movements. Do not push through discomfort.',
  },
};
export const pelvicGuidance = 'Pelvic-floor exercises can help some people, but pain, tightness or difficulty relaxing need assessment. A pelvic-health physiotherapist can tailor both strengthening and relaxation to you.';
export const breathSafety = 'Set the baby safely down or ask a trusted adult to care for them before focusing on a practice. Keep your eyes open if that feels better. Stop if you feel dizzy, panicky, or uncomfortable.';
export const breathInstructions = 'Follow a gentle 4-second in / 4-second out rhythm only if comfortable. No holding or forced deep breaths; your natural rhythm is always okay.';
export const meditation = [
  'Feel the support beneath you. Notice one thing you can see, and one sound around you. There is no need to make the mind empty.',
  'If comfortable, notice a natural breath. When a thought arrives, gently name it “a thought,” then return to the room.',
  'You might say to yourself: “This is a hard moment. I deserve support. I only need to take the next small step.”',
  'Let your attention return to the room. You can finish now, or sit a little longer.',
];
export const grounding = 'Skip it. Instead, notice five things you can see, four things you can feel, and three things you can hear. You can stop at any point, drink some water, or contact someone safe. Meditation is optional, not a cure.';
