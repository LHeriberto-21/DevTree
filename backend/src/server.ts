import dotenv from 'dotenv';
import express from 'express';
import { connectionDB } from './config/db';
import cors from 'cors'

import router from './router/router';
import { corsConfig } from './config/cors';
dotenv.config()
const app = express();

// cors
app.use(cors(corsConfig))

// Leer datos de un formulario en tipo JSON con express 
app.use(express.json())
connectionDB()
app.use('/', router)


export default app;