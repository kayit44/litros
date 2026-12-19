export default function PageIntro({ eyebrow, title, description }) {
  const paragraphs = Array.isArray(description);

  return (
    <header className="page-intro">
      <div className={`page-wrap page-intro__inner${paragraphs ? " page-intro__inner--prose" : ""}`}>
        <div className="page-intro__heading">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
        </div>
        {paragraphs ? (
          <div className="page-intro__description page-intro__description--paragraphs">
            {description.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
        ) : (
          <p className="page-intro__description">{description}</p>
        )}
      </div>
    </header>
  );
}
