/** FAQ answers. Drives both the accordion and the FAQPage structured data. */
export interface Faq { question: string; answer: string }

export const faqs: Faq[] = [
  { question: 'Who do you work with?', answer: 'B2B companies with a clear offer and someone ready to take sales calls. If outbound isn’t a fit for you, we’ll say so on the first call.' },
  { question: 'What does the free test campaign include?', answer: 'On the strategy call we agree one segment to test. We research the accounts and buyers in it, write the messaging for you to approve, launch the campaign, then share the replies, meetings and what we learned.' },
  { question: 'How much does it cost?', answer: 'The test is free. If you want to keep going, we share pricing on the strategy call, based on what the test shows.' },
  { question: 'Do you handle the setup as well?', answer: 'Yes. Market research, your ICP, building and qualifying the list, messaging, the email sending setup and handling replies.' },
  { question: 'Does AI send the emails on its own?', answer: 'No. AI helps with research, scoring and first drafts, but a person approves every campaign before anything is sent.' },
  { question: 'How quickly will we see results?', answer: 'It depends on your market and your offer, so we don’t promise a date. The free test is how we find out: you see real replies from real buyers before you decide anything.' },
  { question: 'How involved does our team need to be?', answer: 'A 30-minute strategy call to start, then approving the target list and messaging before launch. After that, someone on your side takes the sales calls the campaign books.' },
];
