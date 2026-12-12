import { Sequelize } from "sequelize"
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

dotenv.config();

// Se DATABASE_URL estiver definida (ex.: produção), usa ela.
// Caso contrário, usa um banco SQLite local dentro do projeto (Backend/database.sqlite).
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sqlitePath = process.env.SQLITE_PATH || path.resolve(__dirname, "../../database.sqlite");

const sequelize = process.env.DATABASE_URL
    ? new Sequelize(process.env.DATABASE_URL)
    : new Sequelize({ dialect: "sqlite", storage: sqlitePath, logging: false });

// No SQLite, sync({ alter: true }) recria as tabelas e falha por causa das chaves
// estrangeiras quando já há dados. Então, no SQLite, só criamos as tabelas que não existem.
if (sequelize.getDialect() === "sqlite") {
    sequelize.addHook("beforeSync", (options) => {
        options.alter = false;
    });
}

const testConnection = async () => {
    try{
        await sequelize.authenticate();
        console.log('Conexão com o banco de dados realizada com sucesso!')
    } catch(error){
        console.error('Conexão mal sucedida', error)
    }

}

export { sequelize, testConnection}
