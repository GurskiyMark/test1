import { Request, Response } from "express";
import { Router } from "express";


export const productRouter = Router();

productRouter.get(`/`, (req: Request, res: Response) => {
    res.send('product')
})
