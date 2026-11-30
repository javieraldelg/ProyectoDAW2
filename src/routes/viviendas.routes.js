import express from "express";
const router = express.Router();
import viviendasController from "../controllers/viviendas.controller.js";

import { validateBody } from "../middlewares/validate.middleware.js";
import {
    createViviendaSchema,
    patchViviendaSchema,
} from "../schemas/vivienda.schema.js";

/** 
 * @swagger 
 * /api/viviendas:
 *  get:
 *      summary: Obtiene todas las viviendas
 *      tags: [Viviendas]
 *      responses:
 *          200:
 *              description: Lista de viviendas
*/
router.get("/", viviendasController.getViviendas);

/**
 * @swagger
 * /api/viviendas/{id}:
 *  get:
 *      summary: Obtiene una vivienda por su ID
 *      tags: [Viviendas]
 *      parameters:
 *        - in: path
 *          name: id
 *          required: true
 *          schema:
 *             type: integer
 *      responses:
 *          200:
 *              description: Datos de la vivienda
 *          400:
 *              description: Vivienda no encontrada
 */
router.get("/:id", viviendasController.getViviendaById);
  
/**
 * @swagger
 * /api/viviendas:
 *   post:
 *     summary: Crea una nueva vivienda
 *     tags: [Viviendas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [usuario_id, ubicacion, m2, mascota]
 *             properties:
 *                usuario_id:
 *                  type: integer
 *                  example: 1
 *                ubicacion: 
 *                  type: string
 *                  example: Calle Falsa 123
 *                m2:
 *                  type: integer
 *                  example: 100
 *                mascota:
 *                  type: boolean
 *                  example: true
 *                video:
 *                  type: string
 *                  example: https://example.com/video.mp4
 *     responses:
 *         200:
 *           description: Vivienda creada correctamente
 *         400:
 *           description: Error al crear la vivienda
 * 
 */
router.post("/", validateBody(createViviendaSchema), viviendasController.addVivienda);

/**
 * @swagger
 * /api/viviendas/{id}:
 *   patch:
 *     summary: Actualiza parcialmente una vivienda existente
 *     tags: [Viviendas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               ubicacion:
 *                 type: string
 *               habitaciones:
 *                 type: integer
 *               m2:
 *                 type: integer
 *               mascota:
 *                 type: boolean
 *               video:
 *                 type: string
 *     responses:
 *       200:
 *         description: Vivienda actualizada
 *       400:
 *         description: Error de validación (Joi)
 *       404:
 *         description: Vivienda no encontrada
 */
router.patch("/:id", validateBody(patchViviendaSchema),viviendasController.patchVivienda);


/**
 * @swagger
 * /api/viviendas/{id}:
 *   delete:
 *     summary: Elimina una vivienda
 *     tags: [Viviendas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *         200:
 *           description: Vivienda eliminada correctamente
 *         400:
 *           description: Vivienda no encontrada
 */
router.delete("/:id", viviendasController.deleteVivienda)

export default router;