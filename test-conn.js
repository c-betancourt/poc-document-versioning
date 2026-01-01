const { Client } = require('pg');

const client = new Client({
  host: 'localhost',
  port: 55432,
  user: 'postgres',
  password: 'postgres',
  database: 'poc_doc_versioning',
});

client.connect()
  .then(() => {
    console.log('✅ CONEXIÓN OK DESDE NODE (IP CONTENEDOR)');
    return client.end();
  })
  .catch(err => {
    console.error('❌ ERROR:', err.message);
  });
