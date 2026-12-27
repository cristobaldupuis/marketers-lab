export default function SocialMedia() {
  return (
    <>
      <h1>Social Media Management</h1>
      <p>Tools that handle scheduling, publishing, engagement inboxes, and analytics across Facebook, Instagram, TikTok, LinkedIn, X, Pinterest and more.</p>

      <h2>Quick recommendations</h2>
      <ul>
        <li><strong>Buffer</strong> — Best for solo marketers and small teams. Clean UX, genuine free plan (3 channels), starts ~$6/channel/mo. Limited listening.</li>
        <li><strong>Sprout Social</strong> — Best analytics and reporting for enterprise teams. Strong inbox and integrations. From ~$79/seat/mo (Essentials) or higher. No free plan.</li>
        <li><strong>Hootsuite</strong> — Broadest platform coverage and mature suite for mid-market/enterprise. From ~$99/user/mo. Strong on listening add-ons.</li>
        <li><strong>Later</strong> — Visual-first (Instagram/TikTok/Pinterest focus).</li>
      </ul>

      <h2>Why pick each</h2>
      <div className="card" style={{ marginBottom: '1rem' }}>
        <h3>Buffer</h3>
        <p><strong>Use case:</strong> You need reliable scheduling without complexity. Solopreneurs, creators, 1–3 person teams.</p>
        <p><strong>Watch-outs:</strong> Analytics and listening are lighter. Not ideal for heavy governance or large agency workflows.</p>
        <p><a href="https://buffer.com" target="_blank" rel="noopener">Visit Buffer →</a> (affiliate link placeholder)</p>
      </div>
      <div className="card" style={{ marginBottom: '1rem' }}>
        <h3>Sprout Social</h3>
        <p><strong>Use case:</strong> Teams that report upward and need deep analytics, Smart Inbox, and review management.</p>
        <p><strong>Watch-outs:</strong> Higher per-seat cost. Overkill for pure scheduling.</p>
        <p><a href="https://sproutsocial.com" target="_blank" rel="noopener">Visit Sprout →</a></p>
      </div>
      <div className="card">
        <h3>Hootsuite</h3>
        <p><strong>Use case:</strong> Agencies and teams managing many accounts that want one mature platform.</p>
        <p><strong>Watch-outs:</strong> Pricing and add-ons can add up. Interface has a learning curve.</p>
        <p><a href="https://hootsuite.com" target="_blank" rel="noopener">Visit Hootsuite →</a></p>
      </div>

      <p style={{ marginTop: '2rem', color: '#666' }}>Pricing and features checked late 2026 from public sources. Always verify current plans.</p>
    </>
  );
}
