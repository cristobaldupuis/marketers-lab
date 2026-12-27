export default function CMS() {
  return (
    <>
      <h1>Content Management Systems</h1>
      <p>Where marketing sites, landing pages, and content live. Trade-off is usually autonomy vs. flexibility vs. total cost of ownership.</p>

      <ul>
        <li><strong>WordPress</strong> — Still powers a huge share of the web. Best plugin ecosystem, lowest license cost, deep talent pool. Requires more maintenance and developer involvement for complex sites.</li>
        <li><strong>Webflow</strong> — Strong for marketing teams that want design control and autonomy without filing engineering tickets. Managed hosting, clean output, good for B2B/SaaS marketing sites. Higher subscription.</li>
        <li><strong>HubSpot CMS</strong> — When you already live in HubSpot for CRM and automation. Native attribution and lead tools.</li>
      </ul>

      <div className="card" style={{ marginTop: '1.5rem' }}>
        <h3>Practical choice</h3>
        <p>Fast-moving marketing team shipping landing pages weekly and wanting to own the site: Webflow. Content-heavy site with complex architecture or a developer on standby: WordPress. Already deep in HubSpot: HubSpot CMS.</p>
      </div>
    </>
  );
}
