import db from "../config/dbConnect.js";
import { DataTypes } from "sequelize";
import AutoresSchema from './Autores.js'
import EditorasSchema from './Editoras.js'

const LivrosSchema = db.define(
    "Livros",
    {
        codlivro: {
            type: DataTypes.INTEGER,
            primaryKey:true,
            autoIncrement:true
        },
        titulo: {
            type: DataTypes.STRING
        },
        preco: {
            type: DataTypes.FLOAT,
            defaultValue: 0
        },
        paginas: {
            type: DataTypes.INTEGER,
            defaultValue: 0
        },
        codautor: {
            type: DataTypes.INTEGER,
            references: AutoresSchema['codautor']
        },
        codeditora: {
            type: DataTypes.INTEGER,
            references: EditorasSchema['codeditora']
        },

    },
    {
        tableName: 'LIVROS',
        timestamps: false
    }
)

export default LivrosSchema
// CODLIVRO INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
// TITULO VARCHAR(100) NOT NULL,
// PRECO FLOAT NOT NULL,
// PAGINAS INT NOT NULL,
// CODAUTOR INT NOT NULL,
// CODEDITORA INT NOT NULL,