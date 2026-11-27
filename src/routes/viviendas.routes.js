import express from "express";
const router = express.Router();

import {
    getViviendas,
    getViviendaById,
    putVivienda,
    deleteVivienda,
    addVivienda
} from "../controllers/viviendas.controller"

import { validateBody } from "../middlewares/validate.middleware.js";
import {
    createViviendaSchema,
    updateViviendaSchema,
} from "../schemas/vivienda.schema.js";

/** 
 * @swagger 
 * /api/viviendas:
 * get:
 *    summary: Obtiene todas las viviendas
 *   tags: [Viviendas]
 *  responses:
 *     200:
 *       description: Lista de viviendas
*/
router.get("/", getViviendas);

/**
 * @swagger
 * /api/viviendas/{id}:
 * get:
 *   summary: Obtiene una vivienda por su ID
 *  tags: [Viviendas]
 * parameters:
 *   - in: path
 *     name: id
 *    required: true
 *  schema:
 *    type:integer
 *  responses:
 *    200:
 *    description: Datos de la vivienda
 *   400:
 *  description: Vivienda no encontrada
 */
router.get("/:id", getViviendaById);
