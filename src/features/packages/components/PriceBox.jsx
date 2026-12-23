import { useShare } from '@/hooks/useShare';
import { formatCurrency } from '@/utils/formatCurrency';
import { canBookOnline, getPrice, getSaleNote } from '../utils/packageInfo';
import BookNowLink from './BookNowLink';

export default function PriceBox({ item, ref }) {
  const [message, share] = useShare();
  const { price, regularPrice, discount, currency } = getPrice(item.pricing);
  const saleNote = getSaleNote(item.pricing);

  return (
    <div className="side-box price-box" ref={ref}>
      <h3 className="side-head">Cost per Adult</h3>
      <div className="price-info">
        {discount > 0 && (
          <p>
            <del>{formatCurrency(regularPrice, currency)}</del>
            <span>{discount}% OFF</span>
          </p>
        )}
        <strong>{formatCurrency(price, currency)}</strong>
        {saleNote && <small className="sale-note">{saleNote}</small>}
      </div>
      <div className="price-btn">
        <BookNowLink item={item} />
        <button
          type="button"
          className="share-btn"
          onClick={() =>
            share({
              title: document.title,
              text: `${item.title} tour package`,
              url: window.location.href,
            })
          }
        >
          Share
        </button>
        {!canBookOnline(item) && (
          <p className="book-closed">
            Online booking is closed for these dates. Book Now opens our enquiry form.
          </p>
        )}
        <p className="share-msg" role="status">
          {message}
        </p>
      </div>
    </div>
  );
}
