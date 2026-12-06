import type { ChecklistCatalog, ChecklistSet } from '../types';

export const originalChecklist: ChecklistSet = {
  id: 'everyday-support',
  items: [
    { id: 'water', text: 'Keep water and an easy snack within reach.' },
    { id: 'rest', text: 'Ask someone trusted for a short rest break while they care for the baby.' },
    { id: 'connect', text: "Tell one safe person how I'm really doing." },
    { id: 'care', text: "Contact a clinician if I'm struggling. I don't need to wait." },
  ],
};

export const checklistCatalog: ChecklistCatalog = {
  version: 1,
  sets: [
    originalChecklist,
    {
      id: 'make-space',
      items: [
        { id: 'easy-meal', text: 'Choose an easy meal or ask someone to bring one.' },
        { id: 'leave-a-task', text: 'Let one non-essential household task wait.' },
        { id: 'one-sentence', text: 'Write one sentence about how I feel, if that helps.' },
        { id: 'listening-ear', text: 'Ask a trusted person to listen without trying to fix everything.' },
      ],
    },
    {
      id: 'share-the-load',
      items: [
        { id: 'household-help', text: 'Ask someone safe for help with one household task.' },
        { id: 'comfortable-spot', text: 'Make a comfortable spot with water and something to eat nearby.' },
        { id: 'name-a-need', text: 'Name one thing I need today, without judging it.' },
        { id: 'care-company', text: 'Ask someone trusted for company when contacting a clinician, if I need support.' },
      ],
    },
    {
      id: 'permission-to-rest',
      items: [
        { id: 'protected-break', text: 'Arrange a short break while a trusted adult safely cares for the baby.' },
        { id: 'less-pressure', text: 'Give myself permission to do less today.' },
        { id: 'simple-snack', text: 'Keep a simple snack within reach.' },
        { id: 'honest-checkin', text: 'Tell someone safe how the day is really going.' },
      ],
    },
    {
      id: 'gentle-connection',
      items: [
        { id: 'send-a-message', text: 'Send a short message to someone who makes me feel supported.' },
        { id: 'notice-comfort', text: 'Notice one small thing that feels comforting, without forcing positivity.' },
        { id: 'accept-help', text: 'Accept one practical offer of help, if it feels safe and useful.' },
        { id: 'support-options', text: 'Look at support options or contact a professional if I am struggling.' },
      ],
    },
    {
      id: 'care-for-me',
      items: [
        { id: 'refresh-water', text: 'Put fresh water somewhere easy to reach.' },
        { id: 'comfort-adjustment', text: 'Adjust my pillows or seating for comfort.' },
        { id: 'unfiltered-words', text: 'Let a few unfiltered words out in my journal, if I want to.' },
        { id: 'specific-request', text: 'Ask a trusted person for one specific thing that would make today easier.' },
      ],
    },
    {
      id: 'small-next-step',
      items: [
        { id: 'food-help', text: 'Ask for help with a meal or grocery item.' },
        { id: 'quiet-moment', text: 'Take a quiet moment while the baby is safely cared for, if I want one.' },
        { id: 'lower-expectation', text: 'Let go of one expectation that is adding pressure today.' },
        { id: 'next-care-step', text: 'Write down a question for my clinician or reach out if I need help sooner.' },
      ],
    },
  ],
};
