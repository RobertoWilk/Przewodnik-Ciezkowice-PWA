import 'dotenv/config';
import bcrypt from 'bcryptjs';
import cors from 'cors';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { optionalAuth, requireAdmin, requireAuth, requireManager, signToken, type AuthedRequest } from './auth.js';
import {
  getAll,
  getAppSettings,
  getOne,
  insertItinerary,
  insertPlace,
  insertRoute,
  normalizeItinerary,
  normalizePlace,
  normalizeRoute,
  run,
  seedIfEmpty,
  updateItinerary,
  updateAppSettings,
  updatePlace,
  updateRoute,
  type DbItineraryRow,
  type DbPlaceRow,
  type DbRouteRow,
  type DbUserRow,
  DbRouteEnRow,
  DbItineraryEnRow,
  normalizeItineraryLang,
  DbPlaceEnRow,
  normalizePlaceLang,
  normalizeRouteLang
} from './db.js';
import type { ItineraryInput, PlacePhotoInput, RouteInput, RoutePoint, PlaceInput, PlaceGroupInput, RouteGroupInput, ItineraryGroupInput } from './types.js';

seedIfEmpty();

const app = express();
const port = Number(process.env.PORT ?? 4000);

app.use(securityHeaders);
app.use(cors());
app.use(express.json({ limit: '150mb' }));
app.use(optionalAuth);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', app: 'Przewodnik Ciężkowice', time: new Date().toISOString() });
});

app.get('/api/categories', async (_req, res) => {
  try {
    const rows = await getAll<{ category: string; count: string }>(
      'SELECT category, COUNT(*) AS count FROM places GROUP BY category ORDER BY category'
    );

    res.json(
      rows.map((row) => ({
        ...row,
        count: Number(row.count),
        label: categoryLabel(row.category)
      }))
    );
  } catch (error) {
    console.error('Błąd pobierania kategorii:', error);
    res.status(500).json({ error: 'Nie udało się pobrać kategorii' });
  }
});





app.get('/api/places', async (req, res) => {
  try {
    const q = String(req.query.q ?? '').trim();
    const category = String(req.query.category ?? '').trim();

    const where: string[] = [];
    const params: unknown[] = [];

    if (q) {
      params.push(
        `%${q.toLowerCase()}%`,
        `%${q.toLowerCase()}%`,
        `%${q.toLowerCase()}%`,
        `%${q.toLowerCase()}%`
      );

      const start = params.length - 3;

      where.push(
        `(LOWER(name) LIKE $${start + 1} OR
          LOWER(short_description) LIKE $${start + 2} OR
          LOWER(description) LIKE $${start + 3} OR
          LOWER(tags) LIKE $${start + 4})`
      );
    }

    if (category && category !== 'all') {
      params.push(category);
      where.push(`category = $${params.length}`);
    }

    const sql_pl = `
      SELECT * FROM places
      ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
      ORDER BY id ASC
    `;

    const sql_en = `
      SELECT * FROM places_en
      WHERE places_id IN (
        SELECT id FROM places
        ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
      )
      ORDER BY places_id ASC
    `;

    const rows_pl = await getAll<DbPlaceRow>(sql_pl, params);
    const rows_en = await getAll<DbPlaceEnRow>(sql_en, params);

    const normalized_pl = await Promise.all(
      rows_pl.map((row) => normalizePlace(row))
    );

    const normalized_en = await Promise.all(
      rows_en.map((row) => normalizePlaceLang(row))
    );

    res.json({
      pl: normalized_pl,
      en: normalized_en
    });

  } catch (error) {
    console.error('Błąd pobierania miejsc:', error);
    res.status(500).json({
      error: 'Nie udało się pobrać miejsc'
    });
  }
});




app.get('/api/places/:slug', async (req, res) => {
  try {
    const row_pl = await getOne<DbPlaceRow>(
      'SELECT * FROM places WHERE slug = $1',
      [req.params.slug]
    );

    if (!row_pl) {
      return res.status(404).json({
        message: 'Nie znaleziono miejsca.'
      });
    }

    const norm_row_pl = await normalizePlace(row_pl);

    const row_en = await getOne<DbPlaceEnRow>(
      'SELECT * FROM places_en WHERE places_id = $1',
      [norm_row_pl.id]
    );

    if (!row_en) {
      return res.status(404).json({
        message: 'Nie znaleziono miejsca w języku angielskim.'
      });
    }

    const norm_row_en = await normalizePlaceLang(row_en);

    res.json({
      pl: norm_row_pl,
      en: norm_row_en
    });

  } catch (error) {
    console.error('Błąd pobierania miejsca:', error);
    res.status(500).json({
      message: 'Nie udało się pobrać miejsca.'
    });
  }
});



app.get('/api/routes', async (_req, res) => {
  try {
    const rows_pl = await getAll<DbRouteRow>(
      'SELECT * FROM routes ORDER BY id ASC'
    );

    const rows_en = await getAll<DbRouteEnRow>(
      'SELECT * FROM routes_en ORDER BY route_id ASC'
    );

    const normalized_pl = await Promise.all(
      rows_pl.map((row) => normalizeRoute(row))
    );

    const normalized_en = await Promise.all(
      rows_en.map((row) => normalizeRouteLang(row))
    );

    res.json({
      pl: normalized_pl,
      en: normalized_en
    });

  } catch (error) {
    console.error('Błąd pobierania tras:', error);
    res.status(500).json({
      message: 'Nie udało się pobrać tras.'
    });
  }
});



app.get('/api/itineraries', async (_req, res) => {
  try {
    const rows_pl = await getAll<DbItineraryRow>(
      'SELECT * FROM itineraries ORDER BY id ASC'
    );

    const rows_en = await getAll<DbItineraryEnRow>(
      'SELECT * FROM itineraries_en ORDER BY itin_id ASC'
    );

    const normalized_pl = await Promise.all(
      rows_pl.map((row) => normalizeItinerary(row))
    );

    const normalized_en = await Promise.all(
      rows_en.map((row) => normalizeItineraryLang(row))
    );

    res.json({
      pl: normalized_pl,
      en: normalized_en
    });

  } catch (error) {
    console.error('Błąd pobierania planów wycieczek:', error);
    res.status(500).json({
      message: 'Nie udało się pobrać planów wycieczek.'
    });
  }
});



app.get('/api/stats', async (_req, res) => {
  try {
    const placesResult = await getOne<{ count: string }>(
      'SELECT COUNT(*) AS count FROM places'
    );

    const routesResult = await getOne<{ count: string }>(
      'SELECT COUNT(*) AS count FROM routes'
    );

    const usersResult = await getOne<{ count: string }>(
      'SELECT COUNT(*) AS count FROM users WHERE role = $1',
      ['user']
    );

    const totalPlaces = Number(placesResult?.count ?? 0);
    const totalRoutes = Number(routesResult?.count ?? 0);
    const totalUsers = Number(usersResult?.count ?? 0);

    const categoryRows = await getAll<{
      category: string;
      count: string;
    }>(
      'SELECT category, COUNT(*) AS count FROM places GROUP BY category ORDER BY count DESC'
    );

    const byCategory = categoryRows.map((row) => ({
      ...row,
      count: Number(row.count),
      label: categoryLabel(row.category)
    }));

    res.json({
      totalPlaces,
      totalRoutes,
      totalUsers,
      byCategory,
      projectTitle: 'Przewodnik w formie aplikacji mobilnej Ciężkowice'
    });

  } catch (error) {
    console.error('Błąd pobierania statystyk:', error);
    res.status(500).json({
      message: 'Nie udało się pobrać statystyk.'
    });
  }
});



app.get('/api/sources', async (_req, res) => {
  try {
    const placeSources = await getAll<{
      sourceLabel: string;
      sourceUrl: string;
    }>(
      `SELECT DISTINCT
        source_label AS "sourceLabel",
        source_url AS "sourceUrl"
       FROM places
       ORDER BY source_label`
    );

    const routeSources = await getAll<{
      sourceLabel: string;
      sourceUrl: string;
    }>(
      `SELECT DISTINCT
        source_label AS "sourceLabel",
        source_url AS "sourceUrl"
       FROM routes
       ORDER BY source_label`
    );

    const sources = [...placeSources, ...routeSources].filter(
      (source, index, list) =>
        list.findIndex(
          (item) => item.sourceUrl === source.sourceUrl
        ) === index
    );

    res.json(sources);

  } catch (error) {
    console.error('Błąd pobierania źródeł:', error);
    res.status(500).json({
      message: 'Nie udało się pobrać źródeł.'
    });
  }
});


app.get('/api/settings', async (_req, res) => {
  try {
    const settings = await getAppSettings();
    res.json(settings);
  } catch (error) {
    console.error('Błąd pobierania ustawień:', error);
    res.status(500).json({
      message: 'Nie udało się pobrać ustawień aplikacji.'
    });
  }
});

app.post('/api/search-history', (req: AuthedRequest, res) => {
  if (!req.user) return res.status(204).send();
  const query = String(req.body?.query ?? '').trim();
  if (!query) return res.status(400).json({ message: 'Brak zapytania.' });

  run('INSERT INTO search_history (user_id, query) VALUES (?, ?)', [req.user.sub, query]);
  res.status(201).json({ message: 'Zapisano wyszukiwanie.' });
});


app.post('/api/auth/register', async (req, res) => {
  try {
    const email = String(req.body?.email ?? '').trim().toLowerCase();
    const password = String(req.body?.password ?? '');

    if (!email.includes('@') || password.length < 6) {
      return res.status(400).json({
        message: 'Podaj e-mail i hasło mające minimum 6 znaków.'
      });
    }

    const exists = await getOne<DbUserRow>(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );

    if (exists) {
      return res.status(409).json({
        message: 'Konto o takim adresie już istnieje.'
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const result = await run(
      `INSERT INTO users (email, password_hash, role)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [email, passwordHash, 'user']
    );

    const user = result.rows[0];

    if (!user) {
      return res.status(500).json({
        message: 'Nie udało się utworzyć konta.'
      });
    }

    const token = signToken({
      sub: user.id,
      email: user.email,
      role: user.role
    });

    res.status(201).json({
      token,
      user: publicUser(user)
    });

  } catch (error) {
    console.error('Błąd rejestracji:', error);
    res.status(500).json({
      message: 'Nie udało się utworzyć konta.'
    });
  }
});



app.post('/api/auth/login', async (req, res) => {
  try {
    if (isLoginBlocked(req)) {
      return res.status(429).json({
        message: 'Zbyt wiele nieudanych prób logowania. Spróbuj ponownie za kilka minut.'
      });
    }

    const email = String(req.body?.email ?? '').trim().toLowerCase();
    const password = String(req.body?.password ?? '');

    const user = await getOne<DbUserRow>(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      registerLoginFailure(req);

      return res.status(401).json({
        message: 'Nieprawidłowy e-mail lub hasło.'
      });
    }

    clearLoginFailures(req);

    const token = signToken({
      sub: user.id,
      email: user.email,
      role: user.role
    });

    res.json({
      token,
      user: publicUser(user)
    });

  } catch (error) {
    console.error('Błąd logowania:', error);
    res.status(500).json({
      message: 'Nie udało się zalogować.'
    });
  }
});



app.get('/api/me', requireAuth, async (req: AuthedRequest, res) => {
  try {
    const user = await getOne<DbUserRow>(
      'SELECT * FROM users WHERE id = $1',
      [req.user?.sub]
    );

    if (!user) {
      return res.status(404).json({
        message: 'Nie znaleziono użytkownika.'
      });
    }

    res.json(publicUser(user));

  } catch (error) {
    console.error('Błąd pobierania użytkownika:', error);
    res.status(500).json({
      message: 'Nie udało się pobrać użytkownika.'
    });
  }
});



app.get('/api/me/favorites', requireAuth, async (req: AuthedRequest, res) => {
  try {
    const rows_pl = await getAll<DbPlaceRow>(
      `SELECT p.* FROM places p
       INNER JOIN favorites f ON f.place_id = p.id
       WHERE f.user_id = $1
       ORDER BY p.id ASC`,
      [req.user?.sub]
    );

    const rows_en = await getAll<DbPlaceEnRow>(
      `SELECT p.* FROM places_en p
       INNER JOIN favorites f ON f.place_id = p.places_id
       WHERE f.user_id = $1
       ORDER BY p.places_id ASC`,
      [req.user?.sub]
    );

    const normalized_pl = await Promise.all(
      rows_pl.map((row) => normalizePlace(row))
    );

    const normalized_en = await Promise.all(
      rows_en.map((row) => normalizePlaceLang(row))
    );

    res.json({
      pl: normalized_pl,
      en: normalized_en
    });

  } catch (error) {
    console.error('Błąd pobierania ulubionych:', error);
    res.status(500).json({
      message: 'Nie udało się pobrać ulubionych miejsc.'
    });
  }
});


app.post('/api/me/favorites/:placeId', requireAuth, (req: AuthedRequest, res) => {
  const placeId = Number(req.params.placeId);
  const place = getOne<DbPlaceRow>('SELECT * FROM places WHERE id = ?', [placeId]);
  if (!place) return res.status(404).json({ message: 'Nie znaleziono miejsca.' });

  run('INSERT OR IGNORE INTO favorites (user_id, place_id) VALUES (?, ?)', [req.user?.sub, placeId]);
  res.status(201).json({ message: 'Dodano do ulubionych.' });
});

app.delete('/api/me/favorites/:placeId', requireAuth, (req: AuthedRequest, res) => {
  run('DELETE FROM favorites WHERE user_id = ? AND place_id = ?', [req.user?.sub, Number(req.params.placeId)]);
  res.status(204).send();
});


app.get('/api/me/search-history', requireAuth, async (req: AuthedRequest, res) => {
  try {
    const rows = await getAll<{
      id: number;
      query: string;
      created_at: string;
    }>(
      `SELECT id, query, created_at
       FROM search_history
       WHERE user_id = $1
       ORDER BY created_at DESC
       LIMIT 20`,
      [req.user?.sub]
    );

    res.json(
      rows.map((row) => ({
        id: row.id,
        query: row.query,
        createdAt: row.created_at
      }))
    );

  } catch (error) {
    console.error('Błąd pobierania historii wyszukiwania:', error);
    res.status(500).json({
      message: 'Nie udało się pobrać historii wyszukiwania.'
    });
  }
});



app.put('/api/me/password', requireAuth, async (req: AuthedRequest, res) => {
  try {
    const currentPassword = String(req.body?.currentPassword ?? '');
    const newPassword = String(req.body?.newPassword ?? '');

    if (newPassword.length < 6) {
      return res.status(400).json({
        message: 'Nowe hasło musi mieć minimum 6 znaków.'
      });
    }

    const user = await getOne<DbUserRow>(
      'SELECT * FROM users WHERE id = $1',
      [req.user?.sub]
    );

    if (!user) {
      return res.status(404).json({
        message: 'Nie znaleziono użytkownika.'
      });
    }

    if (!(await bcrypt.compare(currentPassword, user.password_hash))) {
      return res.status(401).json({
        message: 'Aktualne hasło jest nieprawidłowe.'
      });
    }

    const passwordHash = await bcrypt.hash(newPassword, 10);

    await run(
      'UPDATE users SET password_hash = $1 WHERE id = $2',
      [passwordHash, user.id]
    );

    res.json({
      message: 'Hasło zostało zmienione.'
    });

  } catch (error) {
    console.error('Błąd zmiany hasła:', error);
    res.status(500).json({
      message: 'Nie udało się zmienić hasła.'
    });
  }
});



app.get('/api/admin/dashboard', requireManager, async (_req, res) => {
  try {
    const places = Number(
      (await getOne<{ count: string }>(
        'SELECT COUNT(*) AS count FROM places'
      ))?.count ?? 0
    );

    const routes = Number(
      (await getOne<{ count: string }>(
        'SELECT COUNT(*) AS count FROM routes'
      ))?.count ?? 0
    );

    const itineraries = Number(
      (await getOne<{ count: string }>(
        'SELECT COUNT(*) AS count FROM itineraries'
      ))?.count ?? 0
    );

    const users = Number(
      (await getOne<{ count: string }>(
        'SELECT COUNT(*) AS count FROM users'
      ))?.count ?? 0
    );

    const searches = Number(
      (await getOne<{ count: string }>(
        'SELECT COUNT(*) AS count FROM search_history'
      ))?.count ?? 0
    );

    const favorites = Number(
      (await getOne<{ count: string }>(
        'SELECT COUNT(*) AS count FROM favorites'
      ))?.count ?? 0
    );

    res.json({
      places,
      routes,
      itineraries,
      users,
      searches,
      favorites
    });

  } catch (error) {
    console.error('Błąd pobierania danych panelu administracyjnego:', error);
    res.status(500).json({
      message: 'Nie udało się pobrać statystyk panelu administracyjnego.'
    });
  }
});



app.get('/api/admin/users', requireAdmin, async (_req, res) => {
  try {
    const users = await getAll<DbUserRow>(
      'SELECT * FROM users ORDER BY role ASC, email ASC'
    );

    res.json(users.map(publicUser));
  } catch (error) {
    console.error('Błąd pobierania użytkowników:', error);
    res.status(500).json({ message: 'Nie udało się pobrać użytkowników.' });
  }
});

app.post('/api/admin/users', requireAdmin, async (req, res) => {
  try {
    const email = String(req.body?.email ?? '').trim().toLowerCase();
    const password = String(req.body?.password ?? '');
    const role = parseRole(req.body?.role);

    if (!email.includes('@') || password.length < 6) {
      return res.status(400).json({
        message: 'Podaj poprawny e-mail i hasło mające minimum 6 znaków.'
      });
    }

    const exists = await getOne<DbUserRow>(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );

    if (exists) {
      return res.status(409).json({
        message: 'Konto o takim adresie już istnieje.'
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    await run(
      'INSERT INTO users (email, password_hash, role) VALUES ($1, $2, $3)',
      [email, passwordHash, role]
    );

    const created = await getOne<DbUserRow>(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );

    res.status(201).json(created ? publicUser(created) : null);
  } catch (error) {
    console.error('Błąd tworzenia użytkownika:', error);

    res.status(500).json({
      message: 'Nie udało się utworzyć użytkownika.'
    });
  }
});

app.put('/api/admin/users/:id/role', requireAdmin, async (req: AuthedRequest, res) => {
  try {
    const id = Number(req.params.id);
    const role = parseRole(req.body?.role);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: 'Nieprawidłowe ID użytkownika.' });
    }

    const user = await getOne<DbUserRow>(
      'SELECT * FROM users WHERE id = $1',
      [id]
    );

    if (!user) {
      return res.status(404).json({ message: 'Nie znaleziono użytkownika.' });
    }

    if (id === req.user?.sub && role !== 'admin') {
      return res.status(400).json({
        message: 'Nie można odebrać roli admin aktualnie zalogowanemu kontu.'
      });
    }

    await run(
      'UPDATE users SET role = $1 WHERE id = $2',
      [role, id]
    );

    const updated = await getOne<DbUserRow>(
      'SELECT * FROM users WHERE id = $1',
      [id]
    );

    res.json(updated ? publicUser(updated) : null);
  } catch (error) {
    console.error('Błąd aktualizacji roli użytkownika:', error);

    res.status(500).json({
      message: 'Nie udało się zmienić roli użytkownika.'
    });
  }
});




app.put('/api/admin/users/:id/password', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const password = String(req.body?.password ?? '');
  if (password.length < 6) return res.status(400).json({ message: 'Hasło musi mieć minimum 6 znaków.' });

  const user = getOne<DbUserRow>('SELECT * FROM users WHERE id = ?', [id]);
  if (!user) return res.status(404).json({ message: 'Nie znaleziono użytkownika.' });

  run('UPDATE users SET password_hash = ? WHERE id = ?', [bcrypt.hashSync(password, 10), id]);
  res.json({ message: 'Hasło użytkownika zostało zresetowane.' });
});

app.delete('/api/admin/users/:id', requireAdmin, (req: AuthedRequest, res) => {
  const id = Number(req.params.id);
  if (id === req.user?.sub) return res.status(400).json({ message: 'Nie można usunąć aktualnie zalogowanego konta.' });
  run('DELETE FROM users WHERE id = ?', [id]);
  res.status(204).send();
});

app.put('/api/admin/settings', requireAdmin, async (req, res) => {
  try {
    await updateAppSettings({
      appTitle: cleanString(req.body?.appTitle) || undefined,
      appSubtitle: cleanString(req.body?.appSubtitle) || undefined,
      contactEmail: cleanString(req.body?.contactEmail) || undefined,
      contactPhone: cleanString(req.body?.contactPhone) || undefined,
      englishEnabled: Boolean(req.body?.englishEnabled)
    });

    const settings = await getAppSettings();
    res.json(settings);
  } catch (error) {
    console.error('Błąd aktualizacji ustawień:', error);
    res.status(500).json({
      message: 'Nie udało się zapisać ustawień aplikacji.'
    });
  }
});


app.post('/api/admin/places', requireManager, async (req, res) => {
  try {
    const place = parsePlaceInput(req.body);

    if (!place) {
      return res.status(400).json({
        message: 'Nieprawidłowe dane miejsca.'
      });
    }

    await insertPlace(place);

    const created = await getOne<DbPlaceRow>(
      'SELECT * FROM places WHERE slug = $1',
      [place.pl.slug]
    );

    res.status(201).json(
      created ? await normalizePlace(created) : null
    );
  } catch (error) {
    console.error('Błąd dodawania miejsca:', error);

    res.status(409).json({
      message: 'Nie udało się dodać miejsca. Sprawdź unikalny slug.',
      error: String(error)
    });
  }
});



app.put('/api/admin/places/:id', requireManager, async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: 'Nieprawidłowe ID miejsca.' });
    }

    const existing = await getOne<DbPlaceRow>(
      'SELECT * FROM places WHERE id = $1',
      [id]
    );

    if (!existing) {
      return res.status(404).json({ message: 'Nie znaleziono miejsca.' });
    }

    const place = parsePlaceInput(req.body);

    if (!place) {
      return res.status(400).json({ message: 'Nieprawidłowe dane miejsca.' });
    }

    await updatePlace(id, place);

    const updated = await getOne<DbPlaceRow>(
      'SELECT * FROM places WHERE id = $1',
      [id]
    );

    res.json(updated ? await normalizePlace(updated) : null);
  } catch (error) {
    console.error('Błąd aktualizacji miejsca:', error);

    res.status(409).json({
      message: 'Nie udało się zaktualizować miejsca.',
      error: String(error)
    });
  }
});


app.delete('/api/admin/places/:id', requireManager, (req, res) => {
  const id = Number(req.params.id);
  run('DELETE FROM places WHERE id = ?', [id]);
  run('DELETE FROM places_en WHERE places_id = ?', [id])
  res.status(204).send();
});


app.post('/api/admin/routes', requireManager, async (req, res) => {
  try {
    const route = parseRouteInput(req.body);

    if (!route) {
      return res.status(400).json({
        message: 'Nieprawidłowe dane trasy.'
      });
    }

    await insertRoute(route);

    const created = await getOne<DbRouteRow>(
      'SELECT * FROM routes WHERE slug = $1',
      [route.pl.slug]
    );

    res.status(201).json(
      created ? await normalizeRoute(created) : null
    );
  } catch (error) {
    console.error('Błąd dodawania trasy:', error);

    res.status(409).json({
      message: 'Nie udało się dodać trasy. Sprawdź unikalny slug.',
      error: String(error)
    });
  }
});

app.put('/api/admin/routes/:id', requireManager, async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: 'Nieprawidłowe ID trasy.'
      });
    }

    const existing = await getOne<DbRouteRow>(
      'SELECT * FROM routes WHERE id = $1',
      [id]
    );

    if (!existing) {
      return res.status(404).json({
        message: 'Nie znaleziono trasy.'
      });
    }

    const route = parseRouteInput(req.body);

    if (!route) {
      return res.status(400).json({
        message: 'Nieprawidłowe dane trasy.'
      });
    }

    await updateRoute(id, route);

    const updated = await getOne<DbRouteRow>(
      'SELECT * FROM routes WHERE id = $1',
      [id]
    );

    res.json(
      updated ? await normalizeRoute(updated) : null
    );
  } catch (error) {
    console.error('Błąd obsługi tras:', error);

    res.status(409).json({
      message: 'Nie udało się dodać lub zaktualizować trasy.',
      error: String(error)
    });
  }
});


app.delete('/api/admin/routes/:id', requireManager, (req, res) => {
  run('DELETE FROM routes WHERE id = ?', [Number(req.params.id)]);
  run('DELETE FROM routes_en WHERE route_id = ?', [Number(req.params.id)]);
  res.status(204).send();
});

//...


app.post('/api/admin/itineraries', requireManager, async (req, res) => {
  try {
    const itinerary = parseItineraryInput(req.body);

    if (!itinerary) {
      return res.status(400).json({
        message: 'Nieprawidłowe dane wycieczki.'
      });
    }

    await insertItinerary(itinerary);

    const created = await getOne<DbItineraryRow>(
      'SELECT * FROM itineraries WHERE slug = $1',
      [itinerary.pl.slug]
    );

    res.status(201).json(
      created ? await normalizeItinerary(created) : null
    );
  } catch (error) {
    console.error('Błąd dodawania wycieczki:', error);

    res.status(409).json({
      message: 'Nie udało się dodać wycieczki. Sprawdź unikalny slug.',
      error: String(error)
    });
  }
});

app.put('/api/admin/itineraries/:id', requireManager, async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: 'Nieprawidłowe ID wycieczki.'
      });
    }

    const existing = await getOne<DbItineraryRow>(
      'SELECT * FROM itineraries WHERE id = $1',
      [id]
    );

    if (!existing) {
      return res.status(404).json({
        message: 'Nie znaleziono wycieczki.'
      });
    }

    const itinerary = parseItineraryInput(req.body);

    if (!itinerary) {
      return res.status(400).json({
        message: 'Nieprawidłowe dane wycieczki.'
      });
    }

    await updateItinerary(id, itinerary);

    const updated = await getOne<DbItineraryRow>(
      'SELECT * FROM itineraries WHERE id = $1',
      [id]
    );

    res.json(
      updated ? await normalizeItinerary(updated) : null
    );
  } catch (error) {
    console.error('Błąd obsługi wycieczek:', error);

    res.status(409).json({
      message: 'Nie udało się dodać lub zaktualizować wycieczki.',
      error: String(error)
    });
  }
});


app.delete('/api/admin/itineraries/:id', requireManager, (req, res) => {
  run('DELETE FROM itineraries WHERE id = ?', [Number(req.params.id)]);
  run('DELETE FROM itineraries_en WHERE itin_id = ?', [Number(req.params.id)]);
  res.status(204).send();
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const serverRoot = path.resolve(__dirname, '..');
const clientDist = path.resolve(serverRoot, '../client/dist');

if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

app.listen(port, () => {
  console.log(`API działa na http://localhost:${port}`);
});

const loginAttempts = new Map<string, { count: number; resetAt: number }>();
const maxLoginAttempts = 5;
const loginWindowMs = 15 * 60 * 1000;

function securityHeaders(_req: Request, res: Response, next: NextFunction) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Permissions-Policy', 'geolocation=(self), camera=(), microphone=()');
  next();
}

function clientKey(req: Request) {
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function isLoginBlocked(req: Request) {
  const key = clientKey(req);
  const entry = loginAttempts.get(key);
  if (!entry) return false;
  if (Date.now() > entry.resetAt) {
    loginAttempts.delete(key);
    return false;
  }
  return entry.count >= maxLoginAttempts;
}

function registerLoginFailure(req: Request) {
  const key = clientKey(req);
  const now = Date.now();
  const current = loginAttempts.get(key);
  if (!current || now > current.resetAt) {
    loginAttempts.set(key, { count: 1, resetAt: now + loginWindowMs });
    return;
  }
  loginAttempts.set(key, { ...current, count: current.count + 1 });
}

function clearLoginFailures(req: Request) {
  loginAttempts.delete(clientKey(req));
}

function parsePlaceInput(body: any): PlaceGroupInput | null {
  const id = Number(body.pl.id);
  const slug = cleanString(body.pl.slug);
  const name = cleanString(body.pl.name);
  const category = cleanString(body.pl.category) as PlaceInput['category'];
  const shortDescription = cleanString(body.pl.shortDescription);
  const description = cleanString(body.pl.description);
  const latitude = Number(body.pl.latitude);
  const longitude = Number(body.pl.longitude);
  const sourceLabel = cleanString(body.pl.sourceLabel);
  const sourceUrl = cleanString(body.pl.sourceUrl);

  if (!id || !slug || !name || !category || !shortDescription || !description || !Number.isFinite(latitude) || !Number.isFinite(longitude) || !sourceLabel || !sourceUrl) {
    return null;
  }

  return {
    pl: {
      id,
      slug,
      name,
      category,
      shortDescription,
      description,
      latitude,
      longitude,
      address: cleanString(body.pl.address) || undefined,
      openingHours: cleanString(body.pl.openingHours) || undefined,
      ticketInfo: cleanString(body.pl.ticketInfo) || undefined,
      website: cleanString(body.pl.website) || undefined,
      phone: cleanString(body.pl.phone) || undefined,
      imageUrl: cleanString(body.pl.imageUrl) || undefined,
      sourceLabel,
      sourceUrl,
      tags: normalizeTags(body.pl.tags),
      isFeatured: Boolean(body.pl.isFeatured),
      funFact: cleanString(body.pl.funFact) || undefined,
      photos: normalizePhotos(body.pl.photos)
    },
    en: {
      id,
      name: cleanString(body.en.name),
      shortDescription: cleanString(body.en.shortDescription),
      description: cleanString(body.en.description),
      openingHours: cleanString(body.en.openingHours) || undefined,
      ticketInfo: cleanString(body.en.ticketInfo) || undefined,
      tags: normalizeTags(body.en.tags),
      funFact: cleanString(body.en.funFact) || undefined
    }

  };
}

function normalizeTags(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(String).map((item) => item.trim()).filter(Boolean);
  return String(value ?? '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseRole(value: unknown): DbUserRow['role'] {
  const role = String(value ?? 'user');
  if (role === 'admin' || role === 'moderator' || role === 'user') return role;
  return 'user';
}

function normalizePhotos(value: unknown): PlacePhotoInput[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((photo) => {
      const raw = photo as Record<string, unknown>;
      return {
        url: cleanString(raw.url),
        caption: cleanString(raw.caption) || undefined,
        sourceLabel: cleanString(raw.sourceLabel) || undefined,
        sourceUrl: cleanString(raw.sourceUrl) || undefined,
        isMain: Boolean(raw.isMain)
      };
    })
    .filter((photo) => photo.url);
}

function parseRouteInput(body: any): RouteGroupInput | null {
  const id = Number(body.pl.id);
  const slug = cleanString(body.pl.slug);
  const title = cleanString(body.pl.title);
  const type = cleanString(body.pl.type) as RouteInput['type'];
  const distanceKm = Number(body.pl.distanceKm);
  const duration = cleanString(body.pl.duration);
  const difficulty = cleanString(body.pl.difficulty) as RouteInput['difficulty'];
  const description = cleanString(body.pl.description);
  const sourceLabel = cleanString(body.pl.sourceLabel);
  const sourceUrl = cleanString(body.pl.sourceUrl);
  const points = normalizeRoutePoints(body.pl.points);

  const titleEn = cleanString(body.en.title);
  const durationEn = cleanString(body.en.duration);
  const descriptionEn = cleanString(body.en.description);
  const pointsEn = normalizeRoutePoints(body.en.points);

  if (
    !id || !slug || !title || !['walking', 'cycling', 'trail'].includes(type) || !Number.isFinite(distanceKm) || !duration || 
    !['łatwa', 'średnia', 'trudna'].includes(difficulty) || !description || !sourceLabel || !sourceUrl || points.length < 2 ||
    !titleEn || !durationEn || !descriptionEn || !pointsEn
  ) {
    return null;
  }

  return { 
    pl: {id, slug, title, type, distanceKm, duration, difficulty, description, points, sourceLabel, sourceUrl},
    en: {id, title: titleEn, duration: durationEn, description: descriptionEn, points: pointsEn}
  };
}

function parseItineraryInput(body: any): ItineraryGroupInput | null {
  const id = Number(body.pl.id);
  const slug = cleanString(body.pl.slug);
  const title = cleanString(body.pl.title);
  const type = cleanString(body.pl.type) as ItineraryInput['type'];
  const description = cleanString(body.pl.description);
  const days = Array.isArray(body.pl.days) ? body.pl.days : [];

  const titleEn = cleanString(body.en.title);
  const descriptionEn = cleanString(body.en.description);
  const daysEn = Array.isArray(body.en.days) ? body.en.days : [];

  if (!id || !slug || !title || !['one_day', 'two_day'].includes(type) || !description || days.length === 0 || 
      !titleEn || !descriptionEn || daysEn.length === 0) {
    return null;
  }

  return { 
    pl: {id, slug, title, type, description, days: days as ItineraryInput['days']},
    en: {id, title: titleEn, description: descriptionEn, days: daysEn}
  };
}

function normalizeRoutePoints(value: unknown): RoutePoint[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((point) => {
      const raw = point as Record<string, unknown>;
      return {
        name: cleanString(raw.name),
        latitude: Number(raw.latitude),
        longitude: Number(raw.longitude)
      };
    })
    .filter((point) => point.name && Number.isFinite(point.latitude) && Number.isFinite(point.longitude));
}

function cleanString(value: unknown) {
  return String(value ?? '').trim();
}

function publicUser(user: DbUserRow) {
  return { id: user.id, email: user.email, role: user.role, createdAt: user.created_at };
}

function categoryLabel(category: string) {
  const labels: Record<string, string> = {
    attraction: 'Atrakcje',
    monument: 'Zabytki',
    nature: 'Przyroda',
    museum: 'Muzea',
    restaurant: 'Restauracje',
    lodging: 'Noclegi',
    viewpoint: 'Punkty widokowe',
    history: 'Historia'
  };
  return labels[category] ?? category;
}
