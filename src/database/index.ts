import mongoose from 'mongoose';
import connection from './config';

const { database, port, host, dbLogging } = connection;

const mongoUri = `mongodb://${host}:${port}/${database}`;

mongoose.set('debug', dbLogging);
console.log('Mongo URI>>', mongoUri);

const mongooseConnection = mongoose.connect(mongoUri);

export default mongooseConnection;