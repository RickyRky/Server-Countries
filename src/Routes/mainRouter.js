const {Router} = require ("express");
const mainCountries = require ("./countries/mainCountries");
const mainRouter = Router();

mainRouter.use("/countries",mainCountries)



module.exports = mainRouter;


