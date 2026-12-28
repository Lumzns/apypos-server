import { MongoMemoryServer } from 'mongodb-memory-server';
import { spawn } from 'child_process';
const mongo = await MongoMemoryServer.create({ instance: { port: 27017, dbName: 'apypos' }, auth: { enable: true, customRootName: 'root', customRootPwd: 'example' } });
console.log('MONGO_UP');
const child = spawn('npx', ['tsx', 'src/server.ts'], { stdio: 'inherit', env: { ...process.env, PORT: process.env.PORT || '10000', IP: '0.0.0.0', WEB_URL: 'https://apypos-server.onrender.com/web', RES_URL: 'https://apypos-server.onrender.com/', DB_IP: '127.0.0.1', DB_PORT: '27017', DB_NAME: 'apypos', DB_USER: 'root', DB_PASSWORD: 'example' } });
child.on('exit', (c) => process.exit(c ?? 0));
