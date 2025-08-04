import express from 'express'
import {createProductHandler , getProductById , getAllProductHandler , deleteProductById} from "../controller/ProductController.js"
const ProductRouter = express.Router();

ProductRouter.get("/", getAllProductHandler);
ProductRouter.post("/", createProductHandler);
ProductRouter.get("/:productId", getProductById);
ProductRouter.delete("/:productId", deleteProductById);


export default ProductRouter