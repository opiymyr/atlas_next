import Link from 'next/link';
import { notFound } from 'next/navigation';
import countries from '@/data/countries';
import { bg } from '@/data/pics';

export default async function City({ params }) {
  const { country, city } = await params;
  const c = countries.find((x) => x.id === country);
  const t = c?.cities.find((x) => x.id === city);

  if (!t) notFound();


  return (
    <>
      <section className="hero" style={bg(t.id)}>
        <h1>{t.name}</h1>
        <Link href={`/${c.id}`} className="btn">← Страна: {c.name}</Link>
      </section>

      <div className="stats">
        <div><b>{t.area}</b>площадь</div>
        <div><b>{t.people}</b>население</div>
        <div><b>{t.year}</b>год основания</div>
      </div>
    </>
  );
}
