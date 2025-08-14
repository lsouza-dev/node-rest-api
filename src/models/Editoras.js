import db from "../config/dbConnect.js";
import { DataTypes } from "sequelize";

const EditorasSchema = db.define(
    "Editoras",
    {
        codeditora: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey:true
        },
        nome: {
            type: DataTypes.STRING,
        }
    },
    {
        tableName: "EDITORAS",
        timestamps: false
    }
)

export default EditorasSchema