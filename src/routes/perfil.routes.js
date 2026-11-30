import express from "express";
const router = express.Router();

import perfilController from "../controllers/perfil.controller.js";

import { validateBody } from "../middlewares/validate.middleware.js";

import {
    createPerfilSchema,
    patchPerfilSchema,
} from "../schemas/perfil.schema.js";

/**
 * @swagger
 * /api/perfiles:
 *  get:
 *      summary: Obtiene todos los perfiles
 *      tags: [Perfiles]
 *      responses:
 *          200:
 *              description: Lista de perfiles
 */

router.get("/", perfilController.getPerfiles);

/**
 * @swagger
 * /api/perfiles/{id}:
 *  get:
 *      summary: Obtiene un perfil por su ID
 *      tags: [Perfiles]
 *      parameters:
 *        - in: path
 *          name: id
 *          required: true
 *          schema:
 *              type: integer
 *      responses:
 *          200:
 *              description: Datos del perfil
 *          404:
 *              description: Perfil no encontrado
 */
router.get("/:id", perfilController.getPerfilById);

/**
 * @swagger
 * /api/perfiles:
 *   post:
 *     summary: Crea un nuevo perfil
 *     tags: [Perfiles]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - usuario_id
 *               - nombre_completo
 *               - dni
 *               - telefono
 *               - birthdate
 *             properties:
 *               usuario_id:
 *                 type: integer
 *                 example: 1
 *               nombre_completo:
 *                 type: string
 *                 example: Juan García López
 *               dni:
 *                 type: string
 *                 example: 12345678Z
 *               telefono:
 *                 type: string
 *                 example: "+34 612 345 678"
 *               birthdate:
 *                 type: string
 *                 format: date
 *                 example: "12/12/2012"
 *     responses:
 *       201:
 *         description: Perfil creado correctamente
 *       400:
 *         description: Datos incorrectos
 */
router.post("/", validateBody(createPerfilSchema), perfilController.createPerfil);

/**
 * @swagger
 * /api/perfiles/{id}:
 *   patch:
 *     summary: Actualiza un perfil
 *     tags: [Perfiles]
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
 *     responses:
 *       200:
 *         description: Perfil actualizado correctamente
 *       404:
 *         description: Perfil no encontrado
 */
router.patch("/:id", validateBody(patchPerfilSchema), perfilController.patchPerfil);

/**
 * @swagger
 * /api/perfiles/{id}:
 *   delete:
 *     summary: Elimina un perfil
 *     tags: [Perfiles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Perfil eliminado correctamente
 *       404:
 *         description: Perfil no encontrado
 */
router.delete("/:id", perfilController.deletePerfil);

export default router;