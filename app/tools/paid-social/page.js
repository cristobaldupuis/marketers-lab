export default function PaidSocial() {
  return (
    <>
      <h1>Paid Social Platforms</h1>
      <p>Native ad managers plus third-party tools. Most growth teams start in the platform itself and layer on management/automation only when volume justifies it.</p>

      <h2>Platform recommendations</h2>
      <ul>
        <li><strong>Meta Ads Manager</strong> — Highest volume for consumer audiences. Most developed attribution environment. Default starting point for most paid social budgets.</li>
        <li><strong>TikTok Ads Manager</strong> — Strong for under-35 audiences and short-form creative. Often lower CPMs for reach; higher creative production demand.</li>
        <li><strong>Pinterest Ads</strong> — Excellent for planning-intent categories (home, fashion, food, weddings). Narrower for non-visual offers.</li>
        <li><strong>YouTube / Google Ads</strong> — Video and intent-driven. Complements social.</li>
        <li><strong>LinkedIn Campaign Manager</strong> — Professional and B2B targeting.</li>
      </ul>

      <div className="card">
        <h3>When to add a third-party tool</h3>
        <p>Most teams run directly in Meta/TikTok Ads Manager until spend and creative volume make bulk management, automated rules, or cross-platform reporting painful. Tools like Madgicx, AdEspresso, or agency-style platforms appear at that stage. Start native.</p>
      </div>

      <p style={{ marginTop: '1.5rem' }}>For experiment tracking across these platforms, see the Growth OS ledger in the consulting section — it joins campaign naming conventions to the tests that produced them without guessing.</p>
    </>
  );
}
