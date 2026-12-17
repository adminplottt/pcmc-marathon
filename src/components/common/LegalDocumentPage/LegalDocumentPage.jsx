import { useEffect } from 'react';
import './LegalDocumentPage.css';

function LegalDocumentPage({ content, titleGap = 35 }) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = content.documentTitle;

    return () => {
      document.title = previousTitle;
    };
  }, [content.documentTitle]);

  const titleId = `legal-doc-title-${content.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

  return (
    <section className="legal-doc" aria-labelledby={titleId}>
      <div className="legal-doc__container">
        <h1
          id={titleId}
          className="legal-doc__title"
          style={{ '--legal-doc-title-gap': `${titleGap}px` }}
        >
          {content.title}
        </h1>

        <div className="legal-doc__content">
          <p className="legal-doc__paragraph">{content.eventTitle}</p>
          <p className="legal-doc__paragraph legal-doc__paragraph--bold">
            {content.lastUpdated}
          </p>
          <p className="legal-doc__paragraph legal-doc__intro">
            {content.intro}
          </p>

          {content.sections.map((section) => (
            <article
              key={section.id}
              className="legal-doc__section"
              aria-labelledby={`legal-section-${section.id}`}
            >
              <h2
                id={`legal-section-${section.id}`}
                className="legal-doc__section-heading"
              >
                {section.heading}
              </h2>

              {section.blocks.map((block, index) => {
                if (block.type === 'list') {
                  return (
                    <ul key={index} className="legal-doc__list">
                      {block.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="legal-doc__list-item">
                          {item}
                        </li>
                      ))}
                    </ul>
                  );
                }

                if (block.type === 'lines') {
                  return (
                    <div key={index} className="legal-doc__lines">
                      {block.items.map((item, itemIndex) => (
                        <p key={itemIndex} className="legal-doc__line">
                          {item}
                        </p>
                      ))}
                    </div>
                  );
                }

                return (
                  <p key={index} className="legal-doc__paragraph">
                    {block.text}
                  </p>
                );
              })}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LegalDocumentPage;
