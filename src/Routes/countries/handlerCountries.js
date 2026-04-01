const getAllHandlerCountries=(req,res)=>{
    res.send("Ruta prueba")
}
const postHandlerCountries=(req,res)=>{
     res.send("Ruta Post")  
}
const getAllHandlerCountry=(req,res)=>{
    res.send("Detalle Pais")

}






module.exports = {getAllHandlerCountries,postHandlerCountries,getAllHandlerCountry};