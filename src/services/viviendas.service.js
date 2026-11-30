import viviendasData from "../data/viviendas.json" with { type: "json" };
import saveToJSON from "../data/data.js";

const getViviendas = () => viviendasData;

const getViviendaById = (id) => {
    return viviendasData.find((v) => v.id === parseInt(id));
};

const addVivienda = (datos) => {
    const nextId = viviendasData.length > 0 ? viviendasData[viviendasData.length -1].id + 1 : 1;

    const newVivienda = {
        id: nextId,
        ...datos,
    };

    viviendasData.push(newVivienda);
    saveToJSON(viviendasData, "viviendas");
    return newVivienda;
};

const patchVivienda = (datos, id) => {
    const index = viviendasData.findIndex((v) => v.id === parseInt(id));
    if (index === -1) return null;

    const updatedVivienda = {
        ...viviendasData[index],
        ...datos,
    };

    viviendasData[index] = updatedVivienda;
    saveToJSON(viviendasData, "viviendas");
    return updatedVivienda;
};

const deleteVivienda = (id) => {
    const index = viviendasData.findIndex((v) => v.id === parseInt(id));
    if (index === -1) return false;

    viviendasData.splice(index, 1);
    saveToJSON(viviendasData, "viviendas");
    return true;
};

export default {
    getViviendas,
    getViviendaById,
    addVivienda,
    patchVivienda,
    deleteVivienda
};