/**
 * Business contact details used in Organization structured data (schema.org).
 *
 * These verified details are added to the Organization JSON-LD automatically.
 *
 *   telephone: '+971 50 000 0000'            ← international format
 *   address:   { streetAddress: '...', addressLocality: 'Dubai', addressRegion: 'Dubai',
 *                postalCode: '00000', addressCountry: 'AE' }
 */
export const BUSINESS = {
  email: 'info@myzonetime.com',
  telephone: '+971 56 150 0773',
  address: {
    streetAddress: 'Al Mutena',
    addressLocality: 'Dubai',
    addressRegion: 'Dubai',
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
