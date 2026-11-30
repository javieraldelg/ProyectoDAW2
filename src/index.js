import express from "express";
import swaggerUI from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";
import apiRoutes from "./routes/index.js";
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());



const swaggerOptions = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "API HomeSwap",
            version: "1.0.0",
            description: "Documentación de la API de compartición de viviendas (Proyecto Intermodular DAW 2)"
        }
    },
    apis: ["./src/routes/*.js"]
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerDocs));


if(process.env.NODE_ENV !== "jest") {
    app.listen(PORT, () => {
        console.log(`Servidor escuchando en el puerto ${PORT}`);
    });
}

app.use("/api", apiRoutes);

export default app;