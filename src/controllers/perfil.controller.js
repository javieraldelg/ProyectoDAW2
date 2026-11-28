import perfilService from "../services/perfil.service.js";

const getPerfiles = (req,res) =>{
    const prefiles = perfilService.getPerfiles();
    res.status(200).json(prefiles);
}

const getPerfilById = (req,res) =>{
    const perfil = perfilService.getPerfilById(req.params.id);

    if(!perfil){
        return res.status(404).json({
            mensaje: "Perfil no encontrado"
        });
    }

    res.status(200).json(perfil)
}

const createPerfil = (req,res) =>{
    const newPerfil = perfilService.addPerfil(req.body);
    res.status(200).json(newPerfil);
}

const updatePerfil = (req,res) =>{
    const actualizado = perfilService.updatePerfil(req.body, req.params.id);

    if(!actualizado){
        return res.status(404).json({
            mensaje: "Perfil no encontrado"
        });
    }
    
    res.status(200).json(actualizado);
}

const deletePerfil = (req,res) =>{
    const eliminado = perfilService.deletePerfil(req.params.id);

    if(!eliminado){
        return res.status(404).json({
            mensaje: "Perfil no encontrado"
        });
    }

    res.status(200).json({
        mensaje: "Perfil eliminado correctamente"
    });
}

export default {
    getPerfiles,
    getPerfilById,
    createPerfil,
    updatePerfil,
    deletePerfil
};