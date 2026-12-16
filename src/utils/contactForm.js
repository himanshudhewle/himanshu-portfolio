import { personalInfo } from '../data/socialLinks.js';

const FORM_ENDPOINT = `https://formsubmit.co/ajax/${personalInfo.email}`;

export async function sendContactMessage({ name, email, message }) {
  const response = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      _subject: `New portfolio message from ${name.trim()}`,
      _template: 'table',
      _captcha: 'true',
    }),
  });

  const result = await response.json();

  if (!response.ok || (result?.success !== true && result?.success !== 'true')) {
    throw new Error(result?.message || 'Unable to send your message. Please try again.');
  }

  return result;
}
