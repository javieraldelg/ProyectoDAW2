export const validateBody = (schema) => {
    return (req, res, next) => {
        const { error , value } = schema.validate(req.body, {
            abortEarly: false, // Devuelve TODOS los errores de golpe, no se para en el primero
            stripUnknown: true, // Elimina campos extra que alguien intente colar y no estén en el schema
        });

        if (error) {
            // Si hay errores, cortamos aquí y resopndemos 400 bad request
            const detalles = error.details.map((err) => err.message);
            return res.status(400).json({
                mensaje: "Error de validación en los datos enviados",
                errores: detalles
            });
        }

        // Remplazamos req.body por el valor limpio y validado
        req.body = value;

        // si todo es correcto: Dejamos pasar la petición al controller
        next();
    };
};