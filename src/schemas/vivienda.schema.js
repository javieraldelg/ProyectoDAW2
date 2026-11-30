import Joi from "joi";

export const createViviendaSchema = Joi.object({
    usuario_id: Joi.number().integer().positive().required(),
    ubicacion: Joi.string().min(3).max(255).required(),
    habitaciones: Joi.number().integer().min(1).max(15),
    m2: Joi.number().integer().min(10).required(),
    mascota: Joi.boolean().required(),
    video: Joi.string().uri().max(500).allow(null, ""),
});

export const patchViviendaSchema = Joi.object({
    ubicacion: Joi.string().min(3).max(255),
    habitaciones: Joi.number().integer().min(1).max(15),
    m2: Joi.number().integer().min(10),
    mascota: Joi.boolean(),
    video: Joi.string().uri().max(500).allow(null, ""),
}).min(1);