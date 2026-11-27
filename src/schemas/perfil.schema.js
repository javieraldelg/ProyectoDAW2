import Joi from "joi";

export const createPerfilSchema = Joi.object({
    usuario_id: Joi.number().integer().positive().required(),
    nombre_completo: Joi.string().min(3).max(100).required(),
    dni: Joi.string().pattern(/^[0-9XY>][0-9]{7}[A-Z]$/i).required(),
    telefono: Joi.string().min(9).max(20).required,
});

export const updatePerfilSchema = Joi.object({
    nombre_completo: Joi.string().min(3).max(100),
    dni: Joi.string().pattern(/^[0-9XY>][0-9]{7}[A-Z]$/i),
    telefono: Joi.string().min(9).max(20),
}).min(1);