import express, {Request, Response} from 'express';
import { productRouter } from './router';

const app = express();
app.use(express.json());
app.use('/products',productRouter)
const PORT = process.env.PORT || 3333;

app.get(`/`, (req: Request, res: Response) =>{
    res.send('test1')
})


app.listen(PORT, () => {
    console.log(`server PORT: ${PORT}`);
})