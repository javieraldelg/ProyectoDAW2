import express from "express";
const router = express.Router();

import usuarioRoutes from "./usuario.routes.js";
// imoprt perfilRoutes from "./perfil.routes.js";
// imoprt viviendaRoutes from ".vivienda.routes.js";

router.use("/usuarios", usuarioRoutes);
// router.use("/perfiles", perfilRoutes);
// router.use("/viviendas", viviendaRoutes);

export default router;