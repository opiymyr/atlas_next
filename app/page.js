import Link from 'next/link';
import countries from '@/data/countries';
import { bg } from '@/data/pics';

export default function Home() {
  const total = countries.reduce((sum, c) => sum + c.cities.length, 0);


  return (
    <>
      <section className="hero home" style={bg('home')}>
        <div className="intro">
          <p>Открывайте страны и города: языки, площадь, население и годы основания.</p>
          <a href="#list" className="btn">Выбрать страну →</a>
        </div>
      </section>

      <div className="stats">
        <div><b>{countries.length}</b>страны</div>
        <div><b>{total}</b>городов</div>
        <div><b>{countries.length}</b>языка</div>
      </div>

      <section id="list">
        <h2>Страны атласа</h2>
        <div className="bento">
          {countries.map((c) => (
            <Link key={c.id} href={`/${c.id}`} className="card" style={bg(c.id)}>
              <span className="tag">{c.lang} язык</span>
              <strong>{c.name}</strong>
              <span className="arrow">↗</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
