export default function Analytics() {
  return (
    <>
      <h1>Analytics</h1>
      <p>Measurement tools. Start with free broad coverage, add product or privacy-focused tools when the question changes.</p>

      <ul>
        <li><strong>Google Analytics (GA4)</strong> — Free, broad web/app/marketing measurement. Default for most teams. Attribution and explorations are solid; privacy and sampling limits appear at scale.</li>
        <li><strong>Mixpanel / Amplitude</strong> — Event-based product analytics, funnels, retention, cohorts. Better when you need to connect acquisition to in-product behavior. Free tiers available; scale with event volume.</li>
        <li><strong>Matomo / Plausible</strong> — Privacy-focused alternatives when GA4’s model is a concern. Matomo can be self-hosted.</li>
      </ul>

      <p style={{ marginTop: '1.5rem' }}>For growth teams running many experiments, the hard part is often not the analytics tool but joining campaign-level results back to the hypothesis and naming convention. That is the gap Growth OS addresses.</p>
    </>
  );
}
