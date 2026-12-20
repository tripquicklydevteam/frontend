import { Link } from 'react-router-dom';

// Four photo links in a row
export default function TileList({ tiles }) {
  return (
    <ul className="four-tile">
      {tiles.map(({ name, image, to }) => (
        <li key={name}>
          <Link to={to}>
            <img src={image} alt="" />
            <span>{name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
