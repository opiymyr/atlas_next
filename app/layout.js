import Link from 'next/link';
import countries from '@/data/countries';
import './globals.css';

export const metadata = { title: 'Атлас', description: 'Страны и города' };

export default function Layout({ children }) {
  return (
    <html lang="ru">
      <body>
        <header>
          <Link href="/" className="logo">Атлас</Link>
          <nav>
            {countries.map((c) => (
              <Link key={c.id} href={`/${c.id}`}>{c.name}</Link>
            ))}
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
