import express from "express";
const router = express.Router();

import {
    getUsuarios,
    getUsuarioById,
    addUsuario,
    putUsuario,
    deleteUsuario
} from "../controllers/usuario.controller.js";

import { validateBody } from "../middlewares/validate.middleware.js";
import {
    createUsuarioSchema,
    updateUsuarioSchema,
} from "../schemas/usuario.schema.js";

/**
 * @swagger
 * /api/usuarios:
 *  get:
 *      summary: Obtiene todos los usuarios
 *      tags: [Usuarios]
 *      responses:
 *          200:
 *              description: Lista de usuarios
 */
router.get("/", getUsuarios);

/**
 * @swagger
 * /api/usuarios/{id}:
 *  get:
 *      summary: Obtiene un usuario por su ID
 *      tags: [Usuarios]
 *      parameters:
 *        - in: path
 *          name: id
 *          required: true
 *          schema:
 *              type: integer
 *      responses:
 *          200:
 *              description: Datos del usuario
 *          400:
 *              description: Usuario no encontrado
 */

router.get("/:id", getUsuario);

/**
 * @swagger
 * /api/usuarios:
 *   post:
 *     summary: Crea un nuevo usuario
 *     tags: [Usuarios]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 example: nuevo@email.com
 *               password:
 *                 type: string
 *                 example: secreto123
 *               rol:
 *                 type: string
 *                 enum: [USER, ADMIN]
 *                 default: USER
 *     responses:
 *       201:
 *         description: Usuario creado
 *       400:
 *         description: Error de validación (Joi)
 */
router.post("/", validateBody(createUsuarioSchema), postUsuario);

/**
 * @swagger
 * /api/usuarios/{id}:
 *   put:
 *     summary: Actualiza un usuario existente
 *     tags: [Usuarios]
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
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               rol:
 *                 type: string
 *                 enum: [USER, ADMIN]
 *     responses:
 *       200:
 *         description: Usuario actualizado
 *       400:
 *         description: Error de validación (Joi)
 *       404:
 *         description: Usuario no encontrado
 */
router.put("/:id", validateBody(updateUsuarioSchema), putUsuario);

/**
 * @swagger
 * /api/usuarios/{id}:
 *   delete:
 *     summary: Elimina un usuario
 *     tags: [Usuarios]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Usuario eliminado
 *       404:
 *         description: Usuario no encontrado
 */
router.delete("/:id", removeUsuario);

export default router;