export default function Email() {
  return (
    <>
      <h1>Email Marketing</h1>
      <p>Platforms for lists, campaigns, automations, and (increasingly) SMS. Choice usually comes down to data model and list size.</p>

      <h2>Quick recommendations</h2>
      <ul>
        <li><strong>Klaviyo</strong> — Best for ecommerce. Strong on behavioral triggers, predictive analytics (once you have enough order data), and Shopify/Woo integrations. Free up to 250 profiles.</li>
        <li><strong>Mailchimp</strong> — Better for straightforward newsletters, service businesses, and smaller or non-ecommerce lists. Often cheaper at larger list sizes if you archive unsubscribes. Free tier available.</li>
        <li><strong>ActiveCampaign</strong> — Strong automation and CRM-like features for more complex journeys.</li>
      </ul>

      <div className="card" style={{ margin: '1.5rem 0' }}>
        <h3>Klaviyo vs Mailchimp</h3>
        <p><strong>Pick Klaviyo</strong> if you run an online store and want emails/SMS triggered by browse and purchase behavior, unified customer profiles, and predictive features once volume supports it.</p>
        <p><strong>Pick Mailchimp</strong> if you mainly send newsletters, have a service/membership business, or want the lower bill as lists grow large.</p>
        <p>Both have free plans around 250 contacts. Entry paid: Mailchimp Essentials ~$13/mo, Klaviyo Email ~$20/mo at small sizes (2026 public pricing).</p>
      </div>

      <p><a href="https://www.klaviyo.com" target="_blank" rel="noopener">Klaviyo →</a> · <a href="https://mailchimp.com" target="_blank" rel="noopener">Mailchimp →</a></p>
      <p style={{ color: '#666', marginTop: '1rem' }}>Affiliate links planned. Data from late-2026 public comparisons.</p>
    </>
  );
}
