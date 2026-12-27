export default function Home() {
  const categories = [
    { slug: 'social-media', name: 'Social Media Management', blurb: 'Scheduling, inbox, analytics across networks. Buffer for simplicity, Sprout for enterprise reporting, Hootsuite for breadth.' },
    { slug: 'paid-social', name: 'Paid Social', blurb: 'Meta for scale and volume, TikTok for younger creative-led, Pinterest for planning intent, YouTube for video.' },
    { slug: 'email', name: 'Email Marketing', blurb: 'Klaviyo for ecommerce behavioral flows, Mailchimp for straightforward newsletters and smaller lists.' },
    { slug: 'cms', name: 'Content Management', blurb: 'WordPress for flexibility and ecosystem, Webflow for marketing autonomy without engineering tickets.' },
    { slug: 'analytics', name: 'Analytics', blurb: 'Google Analytics for free broad measurement, Mixpanel/Amplitude for product behavior and cohorts.' },
  ];

  return (
    <>
      <section className="hero">
        <h1>The independent guide to marketing tools</h1>
        <p style={{ fontSize: '1.25rem', maxWidth: '720px' }}>
          Comparisons, use cases, and practical recommendations so growth teams can choose the right stack — then go deeper with consulting that actually runs experiments.
        </p>
        <p>
          Built from real operator experience. Affiliate relationships where they exist; opinions stay independent.
        </p>
      </section>

      <h2>Browse by category</h2>
      <div className="grid">
        {categories.map((c) => (
          <a key={c.slug} href={`/tools/${c.slug}`} className="card" style={{ display: 'block' }}>
            <h3>{c.name}</h3>
            <p>{c.blurb}</p>
          </a>
        ))}
      </div>

      <section style={{ marginTop: '3rem' }}>
        <h2>From the consulting practice</h2>
        <p>
          Marketers Lab also runs Growth OS — an experiment ledger that joins ad-account campaign names to the experiments that produced them, without guessing. Built for $5M–$50M ecommerce growth teams.
        </p>
        <p>
          <a href="/consulting">See the consulting offer →</a>
        </p>
      </section>
    </>
  );
}
