import dotenv from 'dotenv'
dotenv.config()

import Sequelize from "sequelize";

const urlBanco = process.env.API_BANCO

const database = new Sequelize(urlBanco)

export default database