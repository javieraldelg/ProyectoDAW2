import viviendasService from "../services/viviendas.service.js";

const getViviendas = (req, res) => {
    const viviendas = viviendasService.getViviendaById(req.params.id)
}
 

const getViviendaById = (req, res) => {
    const viviendas = viviendasService.getViviendaById(req.params.id);
    
    if(!viviendas) {
        return res.status(404).json({
            mensaje: "Vivienda no encontrada"
        })
    }
    res.status(200).json(viviendas)
}

const putVivienda = (req, res ) => {
    const actualizado = viviendasService.putVivienda(req.body, req.params.id);
    if(!actualizado){
        return res.status(404).json({
            mensaje: "Vivienda no encontrada"
        })
    }
    res.status(200).json(actualizado)
}

const addVivienda = (req, res) => {
    const nuevaVivienda = viviendasService.addVivienda(req.body);
    res.status(200).json(nuevaVivienda);
}
const deleteVivienda = (req, res) => {
    const eliminado = viviendasService.deleteVivienda(req.params.id);
    if(!eliminado){
        return res.status(404).json({ 
            mensaje: "Vivienda no encontrada"
        }) 
    }
    res.status(200).json({
        mensaje: "Vivienda eliminada correctamente"
    })
}

export default {
    getViviendas,
    getViviendaById,
    putVivienda,
    deleteVivienda,
    addVivienda
}