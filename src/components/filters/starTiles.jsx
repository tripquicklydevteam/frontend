const star = <img src="/images/white-star.png" alt="star" />;

const STARS = [
  {
    key: 'below3',
    label: (
      <>
        Below <br />3 {star}
      </>
    ),
    match: (stars) => stars < 3,
  },
  ...[3, 4, 5].map((number) => ({
    key: String(number),
    label: (
      <>
        {number} {star}
      </>
    ),
    match: (stars) => stars === number,
  })),
];

// Tiles "Below 3, 3, 4, 5 star" with the number of results in each
export const starTiles = (allStars) =>
  STARS.map(({ key, label, match }) => ({
    key,
    label,
    count: allStars.filter((stars) => stars > 0 && match(stars)).length,
  }));

export const matchesStars = (selected, stars) =>
  selected.length === 0 ||
  STARS.some(({ key, match }) => selected.includes(key) && stars > 0 && match(stars));
