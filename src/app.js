import "dotenv/config";

import db from "../database.js";

import Usuario from "../model/usuarios.js";
import Chamados from "../model/chamados.js";

import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

try {
  await db.authenticate();
  console.log("Banco conectado");
  
  // 🔥 CRIA AS TABELAS SE NÃO EXISTIREM
  await db.sync(); 
  // ou, se quiser atualizar sem apagar nada:
  // await db.sync({ alter: true });

  console.log("Tabelas sincronizadas");
} catch (e) {
  console.log(e, "erro ao conectar com banco");
}

import rotas from "../routes/rotas.js";
app.use("/", rotas);

app.listen(process.env.PORTA_SERVER, () => console.log("Servidor online"));
