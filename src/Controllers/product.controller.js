import { ProductsService } from "../Services/product.service.js";
import { ApiError } from "../helpers/error/apiErrors.js";

const instacieServiceproduct = new ProductsService();

// O usuário logado só pode acessar os próprios produtos
const ensureOwner = (req, id_User) => {
    if (req.user?.id !== id_User) {
        throw new ApiError("Você não tem acesso aos produtos deste usuário.", 403);
    }
};

const createProductcontroller = async (req, res) => {
    const { id_User } = req.params;
    ensureOwner(req, id_User);
    const { product_name, category } = req.body;
    const newProduct = await instacieServiceproduct.createProductservice(product_name, category, id_User);
    res.json({ newProduct });
};

const getAllProductscontroller = async (req, res) => {
    const { id_User } = req.params;
    ensureOwner(req, id_User);
    const Products = await instacieServiceproduct.getallProductservice(id_User);
    res.json({ Products });
};

const deletePoductcontroller = async (req, res) => {
    const { id } = req.params;
    const deteleProduct = await instacieServiceproduct.deleteProduct(id, req.user.id);
    res.json({ deteleProduct });
};

export { createProductcontroller, getAllProductscontroller, deletePoductcontroller };
