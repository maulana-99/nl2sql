import { Client } from 'pg';

const db = new Client({
  connectionString: process.env.DATABASE_URL
});

db.connect();

export default db;
