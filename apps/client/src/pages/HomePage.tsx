
import { useEffect, useState } from 'react';
import { PlaceCard } from '../components/PlaceCard';
import { api } from '../lib/api';
import type { Place, PlacesGroup, Stats, ViewName } from '../types';

import { localization } from '../localization';
import { useLangStore } from '../stores/LangStore';
import { LanguageCode } from '../types/Language';

interface HomePageProps {
  onNavigate: (view: ViewName) => void;
  onOpenPlace: (place: Place) => void;
}

export function HomePage({ onNavigate, onOpenPlace }: HomePageProps) {
  const lang: LanguageCode = useLangStore((store) => store.language);
  const [stats, setStats] = useState<Stats | null>(null);
  const [featured, setFeatured] = useState<PlacesGroup | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api.stats().then(setStats).catch(console.error);

    const fetchRoutes = async () => {
      try {
        const data = await api.places();
        const filteredData: PlacesGroup = { pl: [], en: [] };

        for (let placeIdx in data.pl) {
          const fdata_pl = filteredData.pl;
          const fdata_en = filteredData.en;

          if (data.pl[placeIdx].isFeatured) {
            fdata_pl.push(data.pl[placeIdx]);
            fdata_en.push(data.en[placeIdx]);
          }

          if (filteredData.pl.length >= 4) {
            break;
          }
        }

        setFeatured(filteredData);
      } catch (error) {
        console.error('Błąd pobierania danych miejsc:', error);
        setFeatured(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRoutes();
  }, []);

  return (
    <main className="page home-page">
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">{localization.home_main_eb[lang]}</span>
          <h1>{localization.home_main[lang]}</h1>
          <p>{localization.home_main_desc[lang]}</p>

          <div className="hero-actions">
            <button className="primary" onClick={() => onNavigate('map')}>
              {localization.home_main_cta1[lang]}
            </button>

            <button className="secondary" onClick={() => onNavigate('itineraries')}>
              {localization.home_main_cta2[lang]}
            </button>
          </div>
        </div>

        <div className="hero-panel">
          <h2>{localization.home_aside_head[lang]}</h2>

          <ul>
            <li>
              <button className="module-link" onClick={() => onNavigate('map')}>
                {localization.home_aside_p1[lang]}
              </button>
            </li>

            <li>
              <button className="module-link" onClick={() => onNavigate('places')}>
                {localization.home_aside_p2[lang]}
              </button>
            </li>

            <li>
              <button className="module-link" onClick={() => onNavigate('itineraries')}>
                {localization.home_aside_p3[lang]}
              </button>
            </li>

            <li>
              <button className="module-link" onClick={() => onNavigate('places')}>
                {localization.home_aside_p4[lang]}
              </button>
            </li>

            <li>
              <button className="module-link" onClick={() => onNavigate('admin')}>
                {localization.home_aside_p5[lang]}
              </button>
            </li>

            <li>
              <button
                className="module-link"
                onClick={() =>
                  document.getElementById('home-statistics')?.scrollIntoView({
                    behavior: 'smooth'
                  })
                }
              >
                📊 {localization.home_statistics[lang]}
              </button>
            </li>
          </ul>
        </div>
      </section>

      <section
        id="home-statistics"
        className="stats-grid"
        aria-label="Statystyki aplikacji"
      >
        <article>
          <strong>{stats?.totalPlaces ?? '—'}</strong>
          <span>{localization.home_stat1[lang]}</span>
        </article>

        <article>
          <strong>{stats?.totalRoutes ?? '—'}</strong>
          <span>{localization.home_stat2[lang]}</span>
        </article>

        <article>
          <strong>{stats?.totalUsers ?? '—'}</strong>
          <span>{localization.home_stat_users[lang]}</span>
        </article>

        <article>
          <strong>2 463</strong>
          <span>{localization.home_stat_residents[lang]}</span>
          <small>{localization.home_stat_residents_year[lang]}</small>
          <a className="stats-source-link" href="https://bip.malopolska.pl/api/files/3826979#page=24" target="_blank" rel="noreferrer">{localization.home_stat_source[lang]}</a>
        </article>
      </section>

      {stats?.byCategory?.length ? (
        <section className="home-category-stats" aria-label={localization.home_category_stats[lang]}>
          <div className="section-heading">
            <div>
              <span className="eyebrow">{localization.home_category_eyebrow[lang]}</span>
              <h2>{localization.home_category_stats[lang]}</h2>
            </div>
          </div>
          <div className="category-stats-list">
            {stats.byCategory.map((item) => {
              const maxCount = Math.max(...stats.byCategory.map((entry) => entry.count), 1);
              return (
                <div className="category-stat-row" key={item.category}>
                  <div className="category-stat-label"><span>{item.label}</span><strong>{item.count}</strong></div>
                  <div className="category-stat-track"><span style={{ width: `${(item.count / maxCount) * 100}%` }} /></div>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      <section className="section-heading">
        <div>
          <span className="eyebrow">{localization.home_under_eb[lang]}</span>
          <h2>{localization.home_under_head[lang]}</h2>
        </div>

        <button className="link-button" onClick={() => onNavigate('places')}>
          {localization.home_under_btn[lang]}
        </button>
      </section>

      {!isLoading && (
        <div className="cards-grid compact">
          {featured?.pl.map((place, index) => (
            <PlaceCard
              key={place.id}
              place={place}
              placeEn={featured?.en[index]}
              onOpenPlace={() => onOpenPlace(place)}
              onShowOnMap={() => onNavigate('map')}
            />
          ))}
        </div>
      )}
    </main>
  );
}
