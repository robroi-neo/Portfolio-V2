// Search window settings (design-search §15.3).

// Shown when the search box is empty. Clicking one runs it.
// Write them the way a recruiter would actually ask.
export const SEARCH_SUGGESTIONS = [
  'Something built end to end',
  'Projects with a database',
  'Anything with AI?',
  'Laravel work',
  'Something fun',
]

// Typing one of these exactly sends the visitor straight to that address,
// no results shown. Keys are lowercase, with the leading slash.
const TALLY_URL = 'https://tally.robroi.dev/focus'
export const SEARCH_REDIRECTS = {
  '/tally': TALLY_URL,
  '/focus': TALLY_URL,
}
