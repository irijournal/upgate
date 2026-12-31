/** How long a first call takes. */
export const MINUTES = 30;

const stamp = (d: Date) => d.toISOString().replace(/[-:]|\.\d+/g, '');

/**
 * A ready Google Calendar event with a Google Meet link and us as the guest. The visitor presses Save, Google sends the invitation.
 * Options: https://github.com/InteractionDesignFoundation/add-event-to-calendar-docs/blob/main/services/google.md
 */
export function calendarLink(guest: string, phone = '', start?: Date) {
  const about = [`A free ${MINUTES}-minute call with Upgate Creative. Write here what you need, if you like.`, phone && `Call or WhatsApp: ${phone}`, 'https://upgate.in/'].filter(Boolean).join('\n');
  const dates = start ? `${stamp(start)}/${stamp(new Date(+start + MINUTES * 60_000))}` : 'now';
  const more = Object.entries({ text: 'Google Meet with Upgate', details: about, add: guest, vcon: 'meet' });
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&dates=${dates}&${more.map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&')}`;
}
