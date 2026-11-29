/**
 * The consent line shown under the sign-up field. One copy, imported by the
 * card and by /api/subscribe, so the email that records a sign-up quotes the
 * exact words the visitor agreed to (GDPR Art. 7(1): be able to show consent).
 * The card renders "privacy policy" as a link to /privacy.
 */
export const CONSENT_LEAD = "We'll email you occasionally about AI in business. Unsubscribe any time. See our";
export const CONSENT_TEXT = `${CONSENT_LEAD} privacy policy.`;
