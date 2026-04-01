const { Sequelize } = require('sequelize');
const countrymodel = require("./models/Country");


require("dotenv").config();
const {DB_USER, DB_NAME, DB_HOST, DB_PASSWORD, DB_PORT} = process.env;
const sequelize = new Sequelize(`postgres://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_NAME}`,{logging:false});
countrymodel(sequelize)

const {Country} = sequelize.models


module.exports = {...sequelize.models,
    conn:sequelize
}
