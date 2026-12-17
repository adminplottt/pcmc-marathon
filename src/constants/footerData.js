import { ROUTES } from './routes.js';

export const FOOTER_CONTENT = Object.freeze({
  copyright: 'Copyright Reserved 2026 @ PCMC Grand Marathon',
  links: [
    {
      id: 'privacy-policy',
      label: 'Privacy Policy',
      to: ROUTES.PRIVACY_POLICY,
    },
    {
      id: 'terms-and-conditions',
      label: 'Terms & Condition',
      to: ROUTES.TERMS_AND_CONDITIONS,
    },
  ],
});
