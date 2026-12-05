/**
 * After a page change in a paginated list, bring the list back into view. Every list has its
 * search field right above the results, so that is the anchor (fixed header height subtracted).
 * Replaces hard-coded offsets that broke whenever a page's header changed height.
 */
export function scrollToList(headerOffset = 100) {
  const anchor = document.querySelector('main input');
  const top = anchor ? anchor.getBoundingClientRect().top + window.scrollY - headerOffset : 0;
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
}
