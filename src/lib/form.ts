import { SITE } from '../config/site';
import { url } from './url';

/**
 * Where a form goes when JavaScript has not loaded: our own backend, or the email service, or the contact page.
 * It has to be an https address. With `mailto:` Chrome shows “This form is not secure” and stops filling in names and numbers.
 */
export const formAction = SITE.formsEndpoint || (SITE.emailRelay ? `https://formsubmit.co/${SITE.email}` : url('contact/'));
