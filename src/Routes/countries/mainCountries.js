const {Router} = require("express");
const {getAllHandlerCountries,postHandlerCountries,getAllHandlerCountry} = require("./handlerCountries");
const mainCountries = Router();

mainCountries.get("/",getAllHandlerCountries);
mainCountries.post("/create",postHandlerCountries);
mainCountries.get("/detalle/:id",getAllHandlerCountry);

module.exports = mainCountries;

