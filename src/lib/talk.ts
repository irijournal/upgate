/** The direct ways to reach us, built from the site settings. An empty setting hides its button everywhere. */
import { SITE } from '../config/site';
import { calendarLink } from './meet';

const digits = SITE.whatsapp.replace(/\D/g, '');

export const WHATSAPP = digits ? `https://wa.me/${digits}?text=${encodeURIComponent('Hi Upgate! I’d like to talk about a project.')}` : '';
export const CALL = SITE.phone ? `tel:${SITE.phone.replace(/[^\d+]/g, '')}` : '';
/** A booking page of our own if there is one. Otherwise the button opens a small window with days and times (Meet.astro), and without scripts this event. */
export const MEET = SITE.meetLink || calendarLink(SITE.email, SITE.phone);
export const MEET_WINDOW = !SITE.meetLink;
