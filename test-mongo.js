import fs from 'fs/promises';
import { MongoClient } from 'mongodb';

try{
  const envRaw = await fs.readFile('.env', 'utf8');
  const m = envRaw.match(/MONGO_URI\s*=\s*(.+)/) || envRaw.match(/MONGODB_URI\s*=\s*(.+)/) || envRaw.match(/DATABASE_URL\s*=\s*(.+)/);
  if(!m){
    console.error('No MONGO_URI (or MONGODB_URI/DATABASE_URL) found in .env');
    process.exit(1);
  }
  let uri = m[1].trim().replace(/^\"|\"$|^\'|\'$/g, '');
  if(!uri){ console.error('Found key but URI is empty'); process.exit(1); }

  const redacted = uri.includes('@') ? uri.split('@')[0] + '@... (redacted)' : uri;
  console.log('Attempting connection using:', redacted);

  const client = new MongoClient(uri);
  await client.connect();
  console.log('MongoDB connected');
  const admin = client.db().admin();
  const dbs = await admin.listDatabases();
  console.log('Databases:', dbs.databases.map(d => d.name).join(', '));
  await client.close();
  process.exit(0);
}catch(err){
  console.error('Connection error:', err);
  process.exit(1);
}
