import Joi from "joi";

export const createPerfilSchema = Joi.object({
    usuario_id: Joi.number().integer().positive().required(),
    nombre_completo: Joi.string().min(3).max(100).required(),
    dni: Joi.string().pattern(/^[0-9]{8}[A-Z]$/).required(),
    telefono: Joi.string().min(9).max(20).required(),
    birthdate: Joi.date().iso().max("now").required(),
});

export const patchPerfilSchema = Joi.object({
    nombre_completo: Joi.string().min(3).max(100),
    dni: Joi.string().pattern(/^[0-9]{8}[A-Z]$/),
    telefono: Joi.string().min(9).max(20),
    birthdate: Joi.date().iso().max("now"),
}).min(1);