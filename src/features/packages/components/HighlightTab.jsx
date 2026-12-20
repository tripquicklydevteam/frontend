import { htmlToParagraphs } from '@/utils/htmlToText';
import { getHighlights } from '../utils/packageInfo';

export default function HighlightTab({ item }) {
  const about = htmlToParagraphs(item.description || item.excerpt);
  return (
    <>
      {about.map((text) => (
        <p className="tab-note" key={text}>
          {text}
        </p>
      ))}
      <ul className="tick-list highlight-list">
        {getHighlights(item).map((text, i) => (
          <li key={i}>{text}</li>
        ))}
      </ul>
    </>
  );
}
