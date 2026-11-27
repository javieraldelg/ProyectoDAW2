import perfilData from "../data/perfil_usuarios.json" with {type: "json"};
import saveToJSON from "../data/dato.js";

const getPerfiles = () => perfilData();

const getPerfilById = (id) => {
    return perfilData.find((i) => i.id == parseInt(id));
};

const addPerfil = (datos) => {

    const nextId = perfilData.length > 0 ? perfilData[perfilData.length -1].id + 1 : 1;

    const newPerfil = {
        id: nextId,
        ...datos,
    };

    perfilData.push(newPerfil);
    saveToJSON(perfilData, "perfil_usuarios");
    return newPerfil;
};

const updatePerfil = (datos, id) => {

    const index = perfilData.findIndex((i) => i.id === parseInt(id));

    if(index === -1){
        return null;
    };

    const updatedPerfil = {
        ...perfilData[index],
        ...datos,
    };

    perfilData[index] = updatedPerfil;
    saveToJSON(perfilData, "perfil_usuarios");
    return updatedPerfil;
};

const deletePerfil = (id) => {

    const index = perfilData.findIndex((i) => i.id === parseInt(id));

    if(index === -1){
        return false;
    };

    perfilData.splice(index, 1);
    saveToJSON(perfilData, "perfil_usuarios");
    return true;
}

export default{
    getPerfiles,
    getPerfilById,
    addPerfil,
    updatePerfil,
    deletePerfil
}