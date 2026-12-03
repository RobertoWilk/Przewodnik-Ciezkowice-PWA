import { FormEvent, useEffect, useMemo, useState } from 'react';
import { PlaceCard } from '../components/PlaceCard';
import { api } from '../lib/api';
import { categoryEmoji, useCategoryLabels } from '../lib/labels';
import type { CategoryStat, Place, PlaceCategory, PlacesGroup } from '../types';

import { localization } from '../localization';
import { useLangStore } from '../stores/LangStore';
import { LanguageCode } from '../types/Language';

interface PlacesPageProps {
  token?: string;
  onOpenAuth: () => void;
  onShowMap: () => void;
  onOpenPlace: (place: Place) => void;
}

export function PlacesPage({ token, onOpenAuth, onShowMap, onOpenPlace }: PlacesPageProps) {
  const lang: LanguageCode = useLangStore((store) => store.language);
  const categoryLabels = useCategoryLabels();
  const [places, setPlaces] = useState<PlacesGroup | null>(null);
  const [favorites, setFavorites] = useState<PlacesGroup>(() => {
    const saved = localStorage.getItem('favoritePlaces');

    if (!saved) return { pl: [], en: [] };

    try {
      return JSON.parse(saved) as PlacesGroup;
    } catch {
      return { pl: [], en: [] };
    }
  });
  const [categories, setCategories] = useState<CategoryStat[]>([]);
  const [category, setCategory] = useState<PlaceCategory | 'all'>('all');
  const [query, setQuery] = useState('');
  const [message, setMessage] = useState('');

  const [arePlacesLoading, setArePlacesLoading] = useState(true);
    


  useEffect(() => {
    api.categories().then(setCategories).catch(console.error);
  }, []);

  useEffect(() => {
    loadPlaces().catch(console.error);
  }, [category]);

useEffect(() => {
  if (!token) return;

  let cancelled = false;

  async function fetchFavorites() {
    try {
      const data = await api.favorites(token!);
      if (!cancelled) setFavorites(data);
    } catch (error) {
      console.error('Błąd pobierania ulubionych miejsc:', error);
    }
  }

  fetchFavorites();

  return () => {
    cancelled = true;
  };
}, [token]);

  const favoriteIds = useMemo(() => new Set(favorites.pl.map((item) => item.id)), [favorites]);

  useEffect(() => {
    localStorage.setItem('favoritePlaces', JSON.stringify(favorites));
  }, [favorites]);

  async function loadPlaces() {
    //const result = await api.places({ q: query, category });
    //setPlaces(result);

    const fetchPlaces = async () => {
      try {
        const data = await api.places({ q: query, category });
        setPlaces(data);
      } catch (error) {
        console.error("Błąd pobierania danych miejsc:", error);
        setPlaces(null);
      } finally {
        setArePlacesLoading(false);
      }
    };

    fetchPlaces();
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    await loadPlaces();
    if (query.trim()) await api.saveSearch(query.trim(), token).catch(() => undefined);
  }

   function toggleFavorite(place: Place) {
  const placeEn = places?.en.find((item) => item.id === place.id);

  if (favoriteIds.has(place.id)) {
    setFavorites((current) => ({
      pl: current.pl.filter((item) => item.id !== place.id),
      en: current.en.filter((item) => item.id !== place.id),
    }));

    setMessage(localization.plcs_unfav[lang]);
  } else {
    setFavorites((current) => ({
      pl: [...current.pl.filter((item) => item.id !== place.id), place],
      en: placeEn
        ? [...current.en.filter((item) => item.id !== place.id), placeEn]
        : current.en,
    }));

    setMessage(localization.plcs_fav[lang]);
  }
}

  return (
    <main className="page">
      <section className="section-heading">
        <div>
          <span className="eyebrow">{localization.plcs_eb[lang]}</span>
          <h1>{localization.plcs_header[lang]}</h1>
          <p>{localization.plcs_desc[lang]}</p>
        </div>
      </section>

      <form className="toolbar" onSubmit={submit}>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={localization.plcs_search_pch[lang]} />
        <button className="primary">{localization.cmn_search[lang]}</button>
      </form>

      <div className="filter-list horizontal">
        <button className={category === 'all' ? 'active' : ''} onClick={() => setCategory('all')}>
          🗺️ {localization.lbl_all[lang]}
        </button>
        {categories.map((item) => (
          <button key={item.category} className={category === item.category ? 'active' : ''} onClick={() => setCategory(item.category)}>
            {categoryEmoji[item.category]} {categoryLabels[item.category]} ({item.count})
          </button>
        ))}
      </div>

      {message && <p className="success-box">{message}</p>}

      <div className="cards-grid">
        {places?.pl.map((place, index) => (
          <PlaceCard
            key={place.id}
            place={place}
            placeEn={places?.en[index]}
            favorite={favoriteIds.has(place.id)}
            onToggleFavorite={toggleFavorite}
            onShowOnMap={onShowMap}
            onOpenPlace={onOpenPlace}
          />
        ))}
      </div>
    </main>
  );
}


