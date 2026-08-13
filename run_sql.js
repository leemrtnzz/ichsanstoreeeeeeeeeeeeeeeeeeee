import mysql from 'mysql2/promise';
import fs from 'fs';

async function run() {
  const connection = await mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',
    password: '',
    multipleStatements: true
  });

  console.log('Connected to MySQL.');
  const schema = fs.readFileSync('database/migration/schema.sql', 'utf8');
  await connection.query(schema);
  console.log('Schema executed.');

  const seeder = fs.readFileSync('database/seeder/DatabaseSeeder.sql', 'utf8');
  await connection.query(seeder);
  console.log('Seeder executed.');

  await connection.end();
}

run().catch(console.error);
