// The CMS sends some text as HTML. Turn it into plain paragraphs, so no HTML from
// outside is ever put on the page.
export function htmlToParagraphs(html) {
  if (!html) return [];
  const doc = new DOMParser().parseFromString(String(html), 'text/html');
  const blocks = [...doc.body.querySelectorAll('p, li, h1, h2, h3, h4, h5, h6')].filter(
    (el) => !el.querySelector('p, li'),
  );
  const texts = blocks.length
    ? blocks.map((el) => el.textContent)
    : [doc.body.textContent];
  return texts.map((text) => text.replace(/\s+/g, ' ').trim()).filter(Boolean);
}
