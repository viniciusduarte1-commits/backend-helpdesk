import database from "../database.js";
import { DataTypes } from "sequelize";

const Chamados = database.define(
  "chamados",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    titulo: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    descricao: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    categoria: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    prioridade: {
      type: DataTypes.STRING(20),
    },
    status: {
      type: DataTypes.ENUM("Aberto", "Em Andamento", "Concluido"),
      defaultValue: "Aberto",
      allowNull: false,
    },
  },
  {
    timestamps: true,
    createdAt: "criado_em",
    updatedAt: "atualizado_em",
  }
);

export default Chamados;
