import { type Request, type Response } from "express";
import api from "../utils/api.js";

const index = async(req: Request, res: Response) => {
    const response = await api.get("/products");
    const products = response.data;
    res.render("products/index", { products });
}
const create = async(req: Request, res: Response) => {
    if (req.method === "GET") {
        res.render("products/create");
    } else if (req.method === "POST") {
        const product = req.body;
        await api.post("/products", product);
        res.redirect("/products");
    }
}
const read = async(req: Request, res: Response) => {
    const id = req.params.id; 
    const response = await api.get(`/products/${id}`);
    const product = response.data;
    res.render("products/read", { product });
}
const update = async(req: Request, res: Response) => {
    if (req.method === "GET") {
        const id = req.params.id; 
        const response = await api.get(`/products/${id}`);
        const product = response.data;
        res.render("products/update", { product });
    } if (req.method === "POST") {
        const id = req.params.id; 
        const product = req.body;
        await api.put(`/products/${id}`, product);
        res.redirect("/products");
    }
}
const remove = async(req: Request, res: Response) => {}

export default { index, create, read, update, remove }