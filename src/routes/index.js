import express from "express";
const router = express.Router();

import usuarioRoutes from "./usuario.routes.js";
import perfilRoutes from "./perfil.routes.js";
// imoprt viviendaRoutes from ".vivienda.routes.js";

router.use("/usuarios", usuarioRoutes);
router.use("/perfiles", perfilRoutes);
// router.use("/viviendas", viviendaRoutes);

export default router;