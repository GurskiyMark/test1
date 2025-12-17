import express from 'express'
import { productRouter } from './router';


export const app = express();
app.use(express.json());
app.use('/products',productRouter)