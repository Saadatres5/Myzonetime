/**
 * Business contact details used in Organization structured data (schema.org).
 *
 * Fill in the two fields below with your REAL details and rebuild — they are added to the
 * JSON-LD automatically. Leave them empty/null to omit them (nothing is invented).
 *
 *   telephone: '+971 50 000 0000'            ← international format
 *   address:   { streetAddress: '...', addressLocality: 'Dubai', addressRegion: 'Dubai',
 *                postalCode: '00000', addressCountry: 'AE' }
 */
export const BUSINESS = {
  email: 'info@myzonetime.com',
  telephone: '', // email-only contact: the owner does not publish a phone number
  address: {
    addressLocality: 'Dubai',
    addressCountry: 'AE',
  },
};

/** schema.org fields for whichever business details are filled in. */
export function businessSchemaFields() {
  const f = {};
  if (BUSINESS.email) f.email = BUSINESS.email;
  if (BUSINESS.telephone) f.telephone = BUSINESS.telephone;
  if (BUSINESS.address) f.address = { '@type': 'PostalAddress', ...BUSINESS.address };
  return f;
}
