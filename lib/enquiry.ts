import { site } from './content';

/**
 * Turning a submitted enquiry into a WhatsApp message.
 *
 * A static site cannot deliver a WhatsApp message by itself — that needs
 * the WhatsApp Business API and a server to hold the credentials. What it
 * can do is hand the visitor a `wa.me` link with the enquiry already
 * written out, addressed to the mill's number. They press send in
 * WhatsApp and it arrives from their own number, so the reply goes back
 * in the same thread.
 */
export type Enquiry = {
  name: string;
  company: string;
  email: string;
  phone?: string;
  construction?: string;
  gsm?: string;
  message?: string;
};

/** The message body, with blank optional fields left out. */
export function enquiryText(e: Enquiry): string {
  const rows: [string, string | undefined][] = [
    ['Name', e.name],
    ['Company', e.company],
    ['Email', e.email],
    ['Phone', e.phone],
    ['Construction', e.construction],
    ['GSM', e.gsm],
    ['Details', e.message],
  ];

  const body = rows
    .filter(([, v]) => v && v.trim())
    .map(([label, v]) => `${label}: ${v!.trim()}`)
    .join('\n');

  return `New fabric enquiry from the website\n\n${body}`;
}

/** wa.me link asking for a rate on one construction, from its opened card. */
export function rateLink(construction: string, gsm: string): string {
  const text = `Hi, I would like today's rate for ${construction} (${gsm}).\n\nQuantity:\nShade:`;
  return `${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** wa.me deep link that opens WhatsApp with the enquiry ready to send. */
export function whatsappLink(e: Enquiry): string {
  return `${site.whatsapp}?text=${encodeURIComponent(enquiryText(e))}`;
}
