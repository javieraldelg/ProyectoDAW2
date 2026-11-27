import usuarioService from "../services/usuario.service.js";

const getUsuarios = (req, res) => {
    const usuarios = usuarioService.getUsuarios();
    res.json(usuarios);
};

const getusuario = (req, res) => {
    const usuario = usuarioService.getUsuarioById(req.params.id);
    if(!usuario) {
        return res.status(404).jsojn({
            mensaje: "Usuario no encontrado"
        });
    }
    res.json(usuario);
};

const putUsuario = (req, res) => {
    const actualizado = usuarioService.putUsuario(req.body, req.params.id);
    if(!actualizado) {
        return res.status(404).json({
            mensaje: "Usuario no encontrado"
        });
    }
    res.json(actualizado);
};

const removeUsuario = (req, res) => {
    const eliminado = usuarioService.deleteUsuario(req.params.id);
    if (!eliminado) {
        return res.status(404).json({
            mensaje: "Usuario no encontrado"
        });
    }
    res.json({
        mensaje: "Usuario eliminado correctamente"
    });
};

export default {
    getUsuarios,
    getUsuarioById,
    addUsuario,
    putUsuario,
    deleteUsuario
};