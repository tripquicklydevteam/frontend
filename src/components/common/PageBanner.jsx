// Photo banner of About Us, Gallery and Contact Us (phones get their own photo)
export default function PageBanner({ title, name }) {
  return (
    <section className="page-banner">
      <picture>
        <source
          media="(max-width: 767px)"
          srcSet={`/images/banner/${name}-banner-mobi.jpg`}
          width="480"
          height="500"
        />
        <img
          src={`/images/banner/${name}-banner-desk.jpg`}
          alt=""
          width="1366"
          height="500"
        />
      </picture>
      <h1>{title}</h1>
    </section>
  );
}
