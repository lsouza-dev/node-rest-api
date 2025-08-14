import db from "../config/dbConnect.js";
import { DataTypes } from "sequelize";

const AutoresSchema = db.define(
  "Autores",
  {
    codautor: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    nome: {
      type: DataTypes.STRING,
    },
  },
  {
    tableName: "AUTORES",
    timestamps: false,
  }
);

export default AutoresSchema