import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

async function migrate_feedback() {
  console.log('--- Migration Feedback Solution ---');
  try {
    // Services table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS feedback_services (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        description TEXT,
        trust_score FLOAT DEFAULT 100.0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('✔ Table feedback_services ok');

    // Reviews table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS feedback_reviews (
        id SERIAL PRIMARY KEY,
        service_id INTEGER REFERENCES feedback_services(id),
        rating_quality INTEGER,
        rating_price INTEGER,
        rating_speed INTEGER,
        rating_communication INTEGER,
        comment TEXT,
        sentiment TEXT DEFAULT 'neutral',
        media_urls JSONB,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('✔ Table feedback_reviews ok');

    // Users table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS feedback_users (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role TEXT DEFAULT 'client',
        brand_id TEXT, -- For the "Bracelet" / Intervenant system
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('✔ Table feedback_users ok');

    // Insert initial data
    await pool.query(`
      INSERT INTO feedback_services (name, description) 
      VALUES ('Intervenant Plomberie DZ', 'Service rapide 24h/24')
      ON CONFLICT (id) DO NOTHING;
    `);
    
    console.log('Migration terminée avec succès.');
  } catch (err) {
    console.error('Erreur migration:', err);
  } finally {
    await pool.end();
  }
}

migrate_feedback();
