import { ProductEntity } from "../Entities/Product.entity.js";
import { ConsumptionEntity } from "../Entities/Consumption.entity.js";
import { ApiError, NotFoundError } from "../helpers/error/apiErrors.js";

class ProductsService {
    async createProductservice(product_name, category, id_User) {
        const Product = await ProductEntity.create({ product_name, category, id_User });
        return Product;
    }

    // Lista os produtos do usuário já com os consumos calculados de cada um
    async getallProductservice(id_User) {
        return ProductEntity.findAll({
            where: { id_User },
            include: [{ model: ConsumptionEntity, as: "consumptions" }],
            order: [["createdAt", "ASC"]],
        });
    }

    // Exclui o produto (e seus consumos) somente se ele for do usuário logado
    async deleteProduct(id, id_User) {
        const product = await ProductEntity.findByPk(id);
        if (!product) {
            throw new NotFoundError("Produto não encontrado(a)");
        }
        if (product.id_User !== id_User) {
            throw new ApiError("Você não pode excluir este produto.", 403);
        }
        await ConsumptionEntity.destroy({ where: { id_Product: id } });
        await product.destroy();
        return "Deletado com sucesso!!";
    }
}
export { ProductsService };
