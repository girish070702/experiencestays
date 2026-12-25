export const FAKE_ADDRESS_REASON =
  'Fake Listing You Register, You Use an Fake Address Your Property is not matching to that place';

interface PropertyAddressInput {
  formattedAddress: string;
  city: string;
  state: string;
  postalCode?: string;
}

interface ResidentialAddressInput {
  flatHouse?: string;
  locality?: string;
  districtLocality?: string;
  city: string;
  state: string;
  pinCode: string;
}

function normalize(val?: string | null): string {
  return (val || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

function extractNumbers(val?: string | null): string[] {
  return (val || '').match(/\d+/g) || [];
}

/**
 * Compares Stage 1 property address against Final Step residential address.
 * Checks PIN Code, State, City, District/Locality, and Flat/House numeric tokens.
 * Returns { isMatch: boolean, score: number } where score >= 0.8 (80%) is required.
 */
export function verifyAddressMatch(
  property: PropertyAddressInput,
  residential?: ResidentialAddressInput | null,
): { isMatch: boolean; score: number } {
  if (!residential) {
    return { isMatch: false, score: 0 };
  }

  const checks: boolean[] = [];

  // 1. PIN Code
  const propPin = normalize(property.postalCode);
  const resPin = normalize(residential.pinCode);
  checks.push(Boolean(propPin && resPin && propPin === resPin));

  // 2. State
  const propState = normalize(property.state);
  const resState = normalize(residential.state);
  checks.push(Boolean(propState && resState && propState === resState));

  // 3. City
  const propCity = normalize(property.city);
  const resCity = normalize(residential.city);
  checks.push(Boolean(propCity && resCity && propCity === resCity));

  // 4. District / Locality (always included in denominator so omitting it cannot inflate score)
  const resLocality = normalize(residential.districtLocality ?? residential.locality);
  checks.push(Boolean(resLocality && normalize(property.formattedAddress).includes(resLocality)));

  // 5. Flat / House Number (always included in denominator so omitting it cannot inflate score)
  const resNums = extractNumbers(residential.flatHouse);
  const propNums = extractNumbers(property.formattedAddress);
  checks.push(resNums.length > 0 && resNums.some((num) => propNums.includes(num)));

  const passed = checks.filter(Boolean).length;
  const score = checks.length > 0 ? passed / checks.length : 0;

  return { isMatch: score >= 0.8, score };
}
