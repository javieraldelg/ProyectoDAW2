import usuariosData from "../data/usuarios.json" with { type: "json" };
import saveToJSON from "../data/data.js";

const getUsuarios = () => usuariosData;

const getUsuarioById = (id) => {
    return usuariosData.find((u) => u.id === parseInt(id));
};

const addUsuario = (datos) => {
    const nextId = usuariosData.length > 0 ? usuariosData[usuariosData.length -1].id + 1 : 1;

    const newUsuario = {
        id: nextId,
        ...datos,
    };

    usuariosData.push(newUsuario);
    saveToJSON(usuariosData, "usuarios");
    return newUsuario;
};

const patchUsuario = (datos, id) => {
    const index = usuariosData.findIndex((u) => u.id === parseInt(id));
    if (index === -1) return null;

    const updatedUsuario = {
        ...usuariosData[index],
        ...datos,
    };

    usuariosData[index] = updatedUsuario;
    saveToJSON(usuariosData, "usuarios");
    return updatedUsuario;
};

const deleteUsuario = (id) => {
    const index = usuariosData.findIndex((u) => u.id === parseInt(id));
    if (index === -1) return false;

    usuariosData.splice(index, 1);
    saveToJSON(usuariosData, "usuarios");
    return true;
};

export default {
    getUsuarios,
    getUsuarioById,
    addUsuario,
    patchUsuario,
    deleteUsuario
};