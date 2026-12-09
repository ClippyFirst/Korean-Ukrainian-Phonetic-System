/**
 * Public IPA presentation convention.
 * Syllable separators remain in engine data and traces, but are omitted from
 * visible/copyable IPA strings. No other IPA code point is normalized.
 */
export function formatIpaForDisplay(value){
  return String(value??'').replace(/\./gu,'');
}
