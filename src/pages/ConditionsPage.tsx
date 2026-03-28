const conditions = [
  {
    title: 'Bidding',
    body:
      'No live bidding is available in this satirical edition. Expressions of interest remain ceremonial and do not create contractual obligations, transport reservations, or rights to touch the relic.',
  },
  {
    title: 'Condition',
    body:
      'All objects are sold as described, imagined, or very carefully insinuated. Buyers are expected to exercise judgment, reverence, and a realistic view of chronology.',
  },
  {
    title: 'Storage And Handling',
    body:
      'Where lead, incense, reliquary housing, tongs, Arctic containment, or liturgical supervision are recommended, such guidance should be read as both advisory and ominous.',
  },
  {
    title: 'Title And Authenticity',
    body:
      'Ptolemy & Partners uses the terms attributed to, associated with, and traditionally held with deliberate sophistication. These phrases should not be mistaken for panic, though panic may remain appropriate.',
  },
  {
    title: 'Shipping',
    body:
      'White-glove, polar, hazardous, and onager-based freight references are illustrative only. Actual shipping is not offered because there is, mercifully, nothing to ship.',
  },
];

export function ConditionsPage() {
  return (
    <section className="page-shell prose-page">
      <p className="section-heading__eyebrow">Conditions of Sale</p>
      <h1>Terms drafted in a tone of deep institutional confidence</h1>
      <p>
        The following conditions govern access to the catalogue, the interpretation of its claims,
        and the emotional consequences of taking any of it too seriously. They are written in the
        language of auction houses because comedy is often strongest when the furniture is
        expensive.
      </p>

      <div className="conditions-list">
        {conditions.map((condition) => (
          <article key={condition.title} className="detail-card">
            <h2>{condition.title}</h2>
            <p>{condition.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
