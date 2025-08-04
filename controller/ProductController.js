import { createFactory , getElementByIdFactory , getAllFactory , deleteByIdFactory } from "../utility/crudFactory.js";
import ProductModel from "../model/ProductModel.js"

const createProductHandler = createFactory(ProductModel);
const getProductById = getElementByIdFactory(ProductModel);
const getAllProductHandler = getAllFactory(ProductModel);
const deleteProductById = deleteByIdFactory(ProductModel);


export {createProductHandler , getProductById , getAllProductHandler , deleteProductById}