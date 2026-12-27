import './globals.css';

export const metadata = {
  title: 'Marketers Lab — Marketing Tools Compared',
  description: 'Independent comparisons and use cases for the tools growth teams actually use. Social, paid, email, CMS, analytics and more.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <div className="container">
            <nav>
              <a href="/">Marketers Lab</a>
              <a href="/tools">Tools</a>
              <a href="/consulting">Consulting</a>
              <a href="/about">About</a>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer>
          <div className="container">
            <p>Marketers Lab · Independent tool comparisons for growth teams. Affiliate links may be used.</p>
            <p>Product: Growth OS experiment ledger · Demo at demo.marketerslab.com (coming)</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
