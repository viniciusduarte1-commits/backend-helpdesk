import database from "../database.js";
import { DataTypes } from "sequelize";

const Usuario = database.define("usuario", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nome: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING(255),
    unique: true,
    allowNull: false,
    validate: {
      isEmail: true,
    },
  },
  senha: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  perfil: {
    type: DataTypes.ENUM("usuario", "tecnico"),
    allowNull: false,
    defaultValue: "usuario",
  },
});

export default Usuario;