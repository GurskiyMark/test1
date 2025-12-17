import {Request, Response} from 'express';
import { app } from './app';



const PORT = process.env.PORT || 3333;

app.get(`/`, (req: Request, res: Response) =>{
    res.send('test1')
})


app.listen(PORT, () => {
    console.log(`server PORT: ${PORT}`);
})