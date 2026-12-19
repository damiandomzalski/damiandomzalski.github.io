// Splits text into sentences. A full stop only ends a sentence when whitespace or the end of the text follows,
// so "12.99 zł" and "flashfeed.pl" stay in one piece. Whitespace stays attached to the start of each sentence.
export const sentences = (text) => text.match(/.+?[.!?](?=\s|$)|.+$/g) || [];
