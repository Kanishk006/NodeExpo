import { deleteByIdFactory , createFactory , getAllFactory , getElementByIdFactory } from "../utility/crudFactory.js";
import UserModel from "../model/UserModel.js"

const deleteById = deleteByIdFactory(UserModel);
const createUserHandler = createFactory(UserModel);
const getAllUsers = getAllFactory(UserModel); 
const userById = getElementByIdFactory(UserModel);

export {deleteById , createUserHandler , getAllUsers , userById}