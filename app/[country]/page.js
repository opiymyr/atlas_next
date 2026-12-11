import Link from 'next/link';
import { notFound } from 'next/navigation';
import countries from '@/data/countries';
import { bg } from '@/data/pics';

export default async function Country({ params }) {
  const { country } = await params;
  const c = countries.find((x) => x.id === country);

  if (!c) notFound();


  return (
    <>
      <section className="hero" style={bg(c.id)}>
        <h1>{c.name}</h1>
        <Link href="/" className="btn">← Все страны</Link>
      </section>

      <div className="stats">
        <div><b>{c.lang}</b>язык</div>
        <div><b>{c.area}</b>площадь</div>
        <div><b>{c.people}</b>население</div>
      </div>

      <h2>Города</h2>
      {c.cities.map((t) => (
        <Link key={t.id} href={`/${c.id}/${t.id}`} className="row">
          <span className="thumb" style={bg(t.id)} />
          <strong>{t.name}</strong>
          <span>{t.people}</span>
          <span className="arrow">↗</span>
        </Link>
      ))}
    </>
  );
}
