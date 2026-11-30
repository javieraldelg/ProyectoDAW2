import Joi from "joi";

export const createUsuarioSchema = Joi.object({
    email: Joi.string().email().max(100).required(),
    password: Joi.string().min(6).max(255).required(),
    role: Joi.string().valid("USER", "ADMIN").default("USER"),
});

export const patchUsuarioSchema = Joi.object({
    email: Joi.string().email().max(100),
    password: Joi.string().min(6).max(255),
    role: Joi.string().valid("USER", "ADMIN"),
}).min(1);