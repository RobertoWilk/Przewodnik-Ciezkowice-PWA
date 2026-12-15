import bcrypt from 'bcryptjs';
import pg from 'pg';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { seedItineraries, seedPlacePhotos, seedPlaces, seedRoutes } from './seedData.js';
import type { AppSettingsInput, ItineraryGroupInput, PlaceGroupInput, PlacePhotoInput, RouteGroupInput} from './types.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const serverRoot = path.resolve(__dirname, '..');
const defaultDbPath = path.join(serverRoot, 'data', 'ciezkowice.sqlite');
const dbPath = process.env.DB_PATH ? path.resolve(process.env.DB_PATH) : defaultDbPath;
const { Pool } = pg;


const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('Brak zmiennej środowiskowej DATABASE_URL');
}

export const db = new Pool({
  connectionString: databaseUrl,
  ssl: true,
  max: 10,
});


export interface DbPlaceRow {
  id: number;
  slug: string;
  name: string;
  category: string;
  short_description: string;
  description: string;
  latitude: number;
  longitude: number;
  address: string | null;
  opening_hours: string | null;
  ticket_info: string | null;
  website: string | null;
  phone: string | null;
  image_url: string | null;
  source_label: string;
  source_url: string;
  tags: string;
  is_featured: number;
  fun_fact: string | null;
  created_at: string;
  updated_at: string;
}

export interface DbPlaceEnRow {
  places_id: number;
  name: string;
  short_description: string;
  description: string;
  opening_hours: string | null;
  ticket_info: string | null;
  tags: string;
  fun_fact: string | null;
}

export interface DbPlacePhotoRow {
  id: number;
  place_id: number;
  url: string;
  caption: string | null;
  source_label: string | null;
  source_url: string | null;
  is_main: number;
  created_at: string;
}

export interface DbRouteRow {
  id: number;
  slug: string;
  title: string;
  type: string;
  distance_km: number;
  duration: string;
  difficulty: string;
  description: string;
  points_json: string;
  source_label: string;
  source_url: string;
}

export interface DbRouteEnRow {
  route_id: number;
  title: string;
  duration: string;
  description: string;
  points_json: string;
}

export interface DbItineraryRow {
  id: number;
  slug: string;
  title: string;
  type: string;
  description: string;
  days_json: string;
}

export interface DbItineraryEnRow {
  itin_id: number;
  title: string;
  description: string;
  days_json: string;
}

export interface DbUserRow {
  id: number;
  email: string;
  password_hash: string;
  role: 'admin' | 'moderator' | 'user';
  created_at: string;
}

export interface DbSettingRow {
  key: string;
  value: string;
}


async function createTableIfMissing(
  tableName: string,
  createSql: string
): Promise<void> {
  const result = await db.query(
    `SELECT name
     FROM sqlite_master
     WHERE type = 'table' AND name = $1
     LIMIT 1`,
    [tableName]
  );

  if (result.rows.length > 0) {
    console.log(`[DB] Tabela "${tableName}" już istnieje – pomijam tworzenie.`);
    return;
  }

  console.log(`[DB] Tabela "${tableName}" nie istnieje – tworzę ją.`);

  await db.query(createSql);

  console.log(`[DB] Utworzono tabelę "${tableName}".`);
}


 async function initializeSchema() {


  
await createTableIfMissing(
  'users',
  `
    CREATE TABLE users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `
);

    await createTableIfMissing(
      'places',
      `
      CREATE TABLE IF NOT EXISTS places (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      short_description TEXT NOT NULL,
      description TEXT NOT NULL,
      latitude REAL NOT NULL,
      longitude REAL NOT NULL,
      address TEXT,
      opening_hours TEXT,
      ticket_info TEXT,
      website TEXT,
      phone TEXT,
      image_url TEXT,
      source_label TEXT NOT NULL,
      source_url TEXT NOT NULL,
      tags TEXT NOT NULL DEFAULT '[]',
      is_featured INTEGER NOT NULL DEFAULT 0,
      fun_fact TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

    await createTableIfMissing(
      'places_en',
      `
      CREATE TABLE IF NOT EXISTS places_en (
      places_id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      short_description TEXT NOT NULL,
      description TEXT NOT NULL,
      opening_hours TEXT,
      ticket_info TEXT,
      tags TEXT NOT NULL DEFAULT '[]',
      fun_fact TEXT
    );
  `);

    await createTableIfMissing(
      'place_photos',
      `
      CREATE TABLE IF NOT EXISTS place_photos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      place_id INTEGER NOT NULL,
      url TEXT NOT NULL,
      caption TEXT,
      source_label TEXT,
      source_url TEXT,
      is_main INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (place_id) REFERENCES places(id) ON DELETE CASCADE
    );
  `);

    await createTableIfMissing(
      'routes',
      `
    CREATE TABLE IF NOT EXISTS routes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      type TEXT NOT NULL,
      distance_km REAL NOT NULL,
      duration TEXT NOT NULL,
      difficulty TEXT NOT NULL,
      description TEXT NOT NULL,
      points_json TEXT NOT NULL,
      source_label TEXT NOT NULL,
      source_url TEXT NOT NULL
    );
  `);

    await createTableIfMissing(
      'routes_en',
      `
    CREATE TABLE IF NOT EXISTS routes_en (
      route_id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      duration TEXT NOT NULL,
      description TEXT NOT NULL,
      points_json TEXT NOT NULL
    );
  `);

    await createTableIfMissing(
      'itineraries',
      `
    CREATE TABLE IF NOT EXISTS itineraries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      type TEXT NOT NULL,
      description TEXT NOT NULL,
      days_json TEXT NOT NULL
    );
  `);

    await createTableIfMissing(
      'itineraries_en',
      `
    CREATE TABLE IF NOT EXISTS itineraries_en (
      itin_id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      days_json TEXT NOT NULL
    );
  `);  

    await createTableIfMissing(
      'favorites',
      `
    CREATE TABLE IF NOT EXISTS favorites (
      user_id INTEGER NOT NULL,
      place_id INTEGER NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (user_id, place_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (place_id) REFERENCES places(id) ON DELETE CASCADE
    );
  `);

    await createTableIfMissing(
      'search_history',
      `
    CREATE TABLE IF NOT EXISTS search_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      query TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);

    await createTableIfMissing(
      'app_settings',
      `
    CREATE TABLE IF NOT EXISTS app_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);

}

async function migrateUsersRoleSchema() {
  const schema = await getOne<{ has_check: boolean }>(`
  SELECT EXISTS (
    SELECT 1
    FROM pg_constraint c
    JOIN pg_class t ON t.oid = c.conrelid
    WHERE t.relname = 'users'
      AND c.contype = 'c'
  ) AS has_check
`);

if (!schema?.has_check) return;

  const rows = await getAll<{
  id: number;
  email: string;
  password_hash: string;
  role: string;
  created_at: string;
}>('SELECT id, email, password_hash, role, created_at FROM users');
  await db.query('PRAGMA foreign_keys = OFF;');
  try {
    await db.query('DROP TABLE IF EXISTS users_new;');
    await db.query(`
      CREATE TABLE users_new (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT 'user',
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
    `);
    const insert = await db.query('INSERT INTO users_new (id, email, password_hash, role, created_at) VALUES (?, ?, ?, ?, ?)');
    for (const row of rows) {
  await db.query(
    `INSERT INTO users_new
      (id, email, password_hash, role, created_at)
     VALUES ($1, $2, $3, $4, $5)`,
    [
      row.id,
      row.email,
      row.password_hash,
      row.role,
      row.created_at
    ]
  );
}
    await db.query('DROP TABLE users;');
    await db.query('ALTER TABLE users_new RENAME TO users;');
  } finally {
    await db.query('PRAGMA foreign_keys = ON;');
  }
}


export async function getOne<T>(
  sql: string,
  params: unknown[] = []
): Promise<T | undefined> {
  const result = await db.query(sql, params);
  return result.rows[0] as T | undefined;
}

export async function getAll<T>(
  sql: string,
  params: unknown[] = []
): Promise<T[]> {
  const result = await db.query(sql, params);
  return result.rows as T[];
}

export async function run(
  sql: string,
  params: unknown[] = []
) {
  const result = await db.query(sql, params);
  return result;
}


export async function normalizePlace(row: DbPlaceRow) {
  const photoRows = await getPhotosForPlace(row.id)
  const photos = photoRows.map(normalizePhoto);
  const mainPhoto = photos.find((photo) => photo.isMain) ?? photos[0];
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category,
    shortDescription: row.short_description,
    description: row.description,
    latitude: row.latitude,
    longitude: row.longitude,
    address: row.address,
    openingHours: row.opening_hours,
    ticketInfo: row.ticket_info,
    website: row.website,
    phone: row.phone,
    imageUrl: mainPhoto?.url ?? row.image_url,
    sourceLabel: row.source_label,
    sourceUrl: row.source_url,
    tags: safeJson<string[]>(row.tags, []),
    isFeatured: Boolean(row.is_featured),
    funFact: row.fun_fact,
    photos,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

export function normalizePlaceLang(row: DbPlaceEnRow) {
  return {
    id: row.places_id,
    name: row.name,
    shortDescription: row.short_description,
    description: row.description,
    openingHours: row.opening_hours,
    ticketInfo: row.ticket_info,
    tags: safeJson<string[]>(row.tags, []),
    funFact: row.fun_fact,
  };
}

export function normalizePhoto(row: DbPlacePhotoRow) {
  return {
    id: row.id,
    placeId: row.place_id,
    url: row.url,
    caption: row.caption,
    sourceLabel: row.source_label,
    sourceUrl: row.source_url,
    isMain: Number(row.is_main) === 1,
    createdAt: row.created_at
  };
}

export function getPhotosForPlace(placeId: number) {
  return getAll<DbPlacePhotoRow>('SELECT * FROM place_photos WHERE place_id = $1 ORDER BY is_main DESC, id ASC', [placeId]);
}

export function normalizeRoute(row: DbRouteRow) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    type: row.type,
    distanceKm: row.distance_km,
    duration: row.duration,
    difficulty: row.difficulty,
    description: row.description,
    points: safeJson(row.points_json, []),
    sourceLabel: row.source_label,
    sourceUrl: row.source_url
  };
}

export function normalizeRouteLang(row: DbRouteEnRow) {
  return {
    id: row.route_id,
    title: row.title,
    duration: row.duration,
    description: row.description,
    points: safeJson(row.points_json, [])
  };
}

export function normalizeItinerary(row: DbItineraryRow) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    type: row.type,
    description: row.description,
    days: safeJson(row.days_json, [])
  };
}

export function normalizeItineraryLang(row: DbItineraryEnRow) {
  return {
    itin_id: row.itin_id,
    title: row.title,
    description: row.description,
    days: safeJson(row.days_json, [])
  };
}



export async function insertPlace(placeGroup: PlaceGroupInput) {
  const place = placeGroup.pl;
  const placeEn = placeGroup.en;

  await run(
    `INSERT INTO places (
      id, slug, name, category, short_description, description, latitude, longitude,
      address, opening_hours, ticket_info, website, phone, image_url, source_label,
      source_url, tags, is_featured, fun_fact
    ) VALUES (
      $1, $2, $3, $4, $5, $6, $7, $8, $9, $10,
      $11, $12, $13, $14, $15, $16, $17, $18, $19
    )`,
    [
      place.id,
      place.slug,
      place.name,
      place.category,
      place.shortDescription,
      place.description,
      place.latitude,
      place.longitude,
      place.address ?? null,
      place.openingHours ?? null,
      place.ticketInfo ?? null,
      place.website ?? null,
      place.phone ?? null,
      place.imageUrl ?? null,
      place.sourceLabel,
      place.sourceUrl,
      JSON.stringify(place.tags),
      place.isFeatured ? 1 : 0,
      place.funFact ?? null
    ]
  );

  await run(
    `INSERT INTO places_en (
      places_id, name, short_description, description,
      opening_hours, ticket_info, tags, fun_fact
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
    [
      place.id,
      placeEn.name,
      placeEn.shortDescription,
      placeEn.description,
      placeEn.openingHours ?? null,
      placeEn.ticketInfo ?? null,
      JSON.stringify(placeEn.tags),
      placeEn.funFact ?? null
    ]
  );

  await replacePlacePhotos(place.id, place.photos ?? []);
}


export async function updatePlace(id: number, placeGroup: PlaceGroupInput) {
  const place = placeGroup.pl;
  const placeEn = placeGroup.en;
  
  await run(
    `UPDATE places SET
      slug = $1, name = $2, category = $3, short_description = $4, description = $5,
      latitude = $6, longitude = $7, address = $8, opening_hours = $9, ticket_info = $10,
      website = $11, phone = $12, image_url = $13, source_label = $14, source_url = $15,
      tags = $16, is_featured = $17, fun_fact = $18, updated_at = CURRENT_TIMESTAMP
    WHERE id = $19`,
    [
      place.slug,
      place.name,
      place.category,
      place.shortDescription,
      place.description,
      place.latitude,
      place.longitude,
      place.address ?? null,
      place.openingHours ?? null,
      place.ticketInfo ?? null,
      place.website ?? null,
      place.phone ?? null,
      place.imageUrl ?? null,
      place.sourceLabel,
      place.sourceUrl,
      JSON.stringify(place.tags),
      place.isFeatured ? 1 : 0,
      place.funFact ?? null,
      id
    ]
  );

  await run(
    `UPDATE places_en SET
      name = $1, short_description = $2, description = $3, opening_hours = $4, 
      ticket_info = $5, tags = $6, fun_fact = $7
    WHERE places_id = $8`,
    [
      placeEn.name,
      placeEn.shortDescription,
      placeEn.description,
      placeEn.openingHours ?? null,
      placeEn.ticketInfo ?? null,
      JSON.stringify(placeEn.tags),
      placeEn.funFact ?? null,
      id
    ]
  );

  await replacePlacePhotos(id, place.photos ?? []);
}

export async function replacePlacePhotos(
  placeId: number,
  photos: PlacePhotoInput[]
) {
  await run(
    'DELETE FROM place_photos WHERE place_id = $1',
    [placeId]
  );

  const validPhotos = photos.filter(
    (photo) => photo.url && photo.url.trim() !== ''
  );

  if (validPhotos.length === 0) return;

  const mainIndex = validPhotos.findIndex(
    (photo) => photo.isMain === true
  );

  for (let index = 0; index < validPhotos.length; index++) {
    const photo = validPhotos[index];

    await insertPlacePhoto(placeId, {
      ...photo,
      isMain: mainIndex === -1
        ? index === 0
        : index === mainIndex
    });
  }
}

export async function insertPlacePhoto(placeId: number, photo: PlacePhotoInput) {
  await run(
    `INSERT INTO place_photos (place_id, url, caption, source_label, source_url, is_main) VALUES ($1, $2, $3, $4, $5, $6)`,
    [placeId, photo.url, photo.caption ?? null, photo.sourceLabel ?? null, photo.sourceUrl ?? null, photo.isMain ? 1 : 0]
  );
}

export async function insertRoute(routeGroup: RouteGroupInput) {
  const route = routeGroup.pl;
  const routeEn = routeGroup.en;

  await run(
    `INSERT INTO routes (id, slug, title, type, distance_km, duration, difficulty, description, points_json, source_label, source_url)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
    [
      route.id,
      route.slug,
      route.title,
      route.type,
      route.distanceKm,
      route.duration,
      route.difficulty,
      route.description,
      JSON.stringify(route.points),
      route.sourceLabel,
      route.sourceUrl
    ]
  );

  await run(
    `INSERT INTO routes_en (route_id, title, duration, description, points_json)
     VALUES ($1, $2, $3, $4, $5)`,
    [
      routeEn.id,
      routeEn.title,
      routeEn.duration,
      routeEn.description,
      JSON.stringify(routeEn.points),
    ]
  );
}

export async function updateRoute(id: number, routeGroup: RouteGroupInput) {
  const route = routeGroup.pl;
  const routeEn = routeGroup.en;

  await run(
    `UPDATE routes SET
      slug = $1, title = $2, type = $3, distance_km = $4, duration = $5, difficulty = $6,
      description = $7, points_json = $8, source_label = $9, source_url = $10
    WHERE id = $11`,
    [
      route.slug,
      route.title,
      route.type,
      route.distanceKm,
      route.duration,
      route.difficulty,
      route.description,
      JSON.stringify(route.points),
      route.sourceLabel,
      route.sourceUrl,
      id
    ]
  );

  await run(
    `UPDATE routes_en SET
      title = $1, duration = $2, description = $3, points_json = $4
    WHERE route_id = $5`,
    [
      routeEn.title,
      routeEn.duration,
      routeEn.description,
      JSON.stringify(routeEn.points),
      id
    ]
  );
}

export async function insertItinerary(itineraryGroup: ItineraryGroupInput) {
  const itinerary = itineraryGroup.pl;
  const itineraryEn = itineraryGroup.en;
  await run(
    `INSERT INTO itineraries (id, slug, title, type, description, days_json) VALUES ($1, $2, $3, $4, $5, $6)`,
    [itinerary.id, itinerary.slug, itinerary.title, itinerary.type, itinerary.description, JSON.stringify(itinerary.days)]
  );
  await run(
    `INSERT INTO itineraries_en (itin_id, title, description, days_json) VALUES ($1, $2, $3, $4)`,
    [itinerary.id, itineraryEn.title, itineraryEn.description, JSON.stringify(itineraryEn.days)]
  );
}

export async function updateItinerary(id: number, itineraryGroup: ItineraryGroupInput) {
  const itinerary = itineraryGroup.pl;
  const itineraryEn = itineraryGroup.en;
  await run(
    `UPDATE itineraries SET slug = $1, title = $2, type = $3, description = $4, days_json = $5 WHERE id = $6`,
    [itinerary.slug, itinerary.title, itinerary.type, itinerary.description, JSON.stringify(itinerary.days), id]
  );
  await run(
    `UPDATE itineraries_en SET title = $1, description = $2, days_json = $3 WHERE itin_id = $4`,
    [itineraryEn.title, itineraryEn.description, JSON.stringify(itineraryEn.days), id]
  )
}



export async function seedIfEmpty() {
  await initializeSchema();
  await seedDefaultSettings();

  // Konto administratora
  const adminEmail = process.env.ADMIN_EMAIL ?? 'admin@ciezkowice.local';
  const adminPassword = process.env.ADMIN_PASSWORD ?? 'admin123';

  const admin = await getOne<DbUserRow>(
    'SELECT * FROM users WHERE email = $1',
    [adminEmail]
  );

  if (!admin) {
    const passwordHash = await bcrypt.hash(adminPassword, 10);

    await run(
      `INSERT INTO users (email, password_hash, role)
       VALUES ($1, $2, $3)`,
      [adminEmail, passwordHash, 'admin']
    );
  }

  // Miejsca – dodawaj tylko te, których jeszcze nie ma
  for (const place of seedPlaces) {
    const existingPlace = await getOne<{ id: string }>(
      'SELECT id FROM places WHERE slug = $1',
      [place.pl.slug]
    );

    if (!existingPlace) {
      console.log(`[SEED] Dodaję miejsce: ${place.pl.name}`);
      await insertPlace(place);
    } else {
      console.log(`[SEED] Miejsce już istnieje: ${place.pl.name}`);
    }
  }

  // Zdjęcia miejsc – pobieraj z osobnej tablicy seedPlacePhotos
  for (const photoGroup of seedPlacePhotos) {
    const place = await getOne<{ id: number }>(
      'SELECT id FROM places WHERE slug = $1',
      [photoGroup.placeSlug]
    );

    if (!place) {
      console.log(
        `[SEED] Nie znaleziono miejsca dla zdjęć: ${photoGroup.placeSlug}`
      );
      continue;
    }

    const photosCount = await getOne<{ count: number | string }>(
      'SELECT COUNT(*) AS count FROM place_photos WHERE place_id = $1',
      [place.id]
    );

    if (Number(photosCount?.count ?? 0) === 0) {
      console.log(
        `[SEED] Dodaję ${photoGroup.photos.length} zdjęć dla: ${photoGroup.placeSlug}`
      );

      await replacePlacePhotos(place.id, photoGroup.photos);
    } else {
      console.log(
        `[SEED] Zdjęcia już istnieją dla: ${photoGroup.placeSlug}`
      );
    }
  }

  // Trasy – dodawaj tylko te, których jeszcze nie ma
  for (const route of seedRoutes) {
    const existingRoute = await getOne<{ id: string }>(
      'SELECT id FROM routes WHERE slug = $1',
      [route.pl.slug]
    );

    if (!existingRoute) {
      console.log(`[SEED] Dodaję trasę: ${route.pl.slug}`);
      await insertRoute(route);
    } else {
      console.log(`[SEED] Trasa już istnieje: ${route.pl.slug}`);
    }
  }

  // Plany wycieczek – dodawaj tylko te, których jeszcze nie ma
  for (const itinerary of seedItineraries) {
    const existingItinerary = await getOne<{ id: string }>(
      'SELECT id FROM itineraries WHERE slug = $1',
      [itinerary.pl.slug]
    );

    if (!existingItinerary) {
      console.log(`[SEED] Dodaję plan: ${itinerary.pl.slug}`);
      await insertItinerary(itinerary);
    } else {
      console.log(`[SEED] Plan już istnieje: ${itinerary.pl.slug}`);
    }
  }

  console.log('[SEED] Seedowanie zakończone.');
}



  

export async function seedDatabase() {
  const placesCount = Number(
    (await getOne<{ count: string }>(
      'SELECT COUNT(*) AS count FROM places'
    ))?.count ?? 0
  );

  if (placesCount === 0) {
    for (const place of seedPlaces) {
      await insertPlace(place);
    }
  }

  const photosCount = Number(
    (await getOne<{ count: string }>(
      'SELECT COUNT(*) AS count FROM place_photos'
    ))?.count ?? 0
  );

  if (photosCount === 0) {
    for (const entry of seedPlacePhotos) {
      const place = await getOne<DbPlaceRow>(
        'SELECT * FROM places WHERE slug = $1',
        [entry.placeSlug]
      );

      if (place) {
        await replacePlacePhotos(place.id, entry.photos);
      }
    }
  }

  const routesCount = Number(
    (await getOne<{ count: string }>(
      'SELECT COUNT(*) AS count FROM routes'
    ))?.count ?? 0
  );

  if (routesCount === 0) {
    for (const route of seedRoutes) {
      await insertRoute(route);
    }
  }

  const itinerariesCount = Number(
    (await getOne<{ count: string }>(
      'SELECT COUNT(*) AS count FROM itineraries'
    ))?.count ?? 0
  );

  if (itinerariesCount === 0) {
    for (const itinerary of seedItineraries) {
      await insertItinerary(itinerary);
    }
  }
}

export async function getAppSettings() {
  const rows = await getAll<DbSettingRow>(
    'SELECT key, value FROM app_settings'
  );

  const data = Object.fromEntries(
    rows.map((row) => [row.key, parseSetting(row.value)])
  );

  return {
    appTitle: String(data.appTitle ?? 'Przewodnik Ciężkowice'),
    appSubtitle: String(data.appSubtitle ?? 'PWA • mapa • trasy • historia'),
    contactEmail: String(data.contactEmail ?? ''),
    contactPhone: String(data.contactPhone ?? ''),
    englishEnabled: Boolean(data.englishEnabled ?? true)
  };
}



export async function updateAppSettings(settings: AppSettingsInput) {
  for (const [key, value] of Object.entries(settings)) {
    if (value === undefined) continue;

    await run(
      'INSERT OR REPLACE INTO app_settings (key, value) VALUES ($1, $2)',
      [key, JSON.stringify(value)]
    );
  }
}



async function seedDefaultSettings() {
  const defaults: Required<AppSettingsInput> = {
    appTitle: 'Przewodnik Ciężkowice',
    appSubtitle: 'PWA • mapa • trasy • historia',
    contactEmail: 'kontakt@ciezkowice.local',
    contactPhone: '+48 14 62 85 800',
    englishEnabled: true
  };

  for (const [key, value] of Object.entries(defaults)) {
    const existing = await getOne<DbSettingRow>(
      'SELECT * FROM app_settings WHERE key = $1',
      [key]
    );

    if (!existing || existing.value === '""' || existing.value === '') {
      await run(
        `INSERT OR REPLACE INTO app_settings (key, value)
         VALUES ($1, $2)`,
        [key, JSON.stringify(value)]
      );
    }
  }
}


function parseSetting(value: string) {
  try {
    return JSON.parse(value) as unknown;
  } catch {
    return value;
  }
}

function safeJson<T>(value: string, fallback: T): T {
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}
