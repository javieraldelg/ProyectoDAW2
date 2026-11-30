import request from "supertest";
import app from "../index.js";

describe("Endpoints de /api/perfiles", () => {

    let createdPerfilId;

    test("GET /api/perfiles debería devolver un array y status 200", async () => {
        const res = await request(app).get("/api/perfiles");

        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });


    test("POST /api/perfiles con datos válidos debería crear un perfil", async () => {
        const res = await request(app).post("/api/perfiles").send({
            usuario_id: 1,
            nombre_completo: "Juan García López",
            dni: "12345678Z",
            telefono: "+34612345678",
            birthdate: "1998-05-14"
        });

        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty("id");

        createdPerfilId = res.body.id;
    });


    test("GET /api/perfiles/:id debería devolver un perfil", async () => {
        const res = await request(app).get(`/api/perfiles/${createdPerfilId}`);

        expect(res.statusCode).toBe(200);
    });


    test("PATCH /api/perfiles/:id debería actualizar el perfil", async () => {
        const res = await request(app).patch(`/api/perfiles/${createdPerfilId}`).send({
                nombre_completo: "Juan García Actualizado"
            });

        expect(res.statusCode).toBe(200);
    });


    test("DELETE /api/perfiles/:id debería eliminar el perfil creado", async () => {
        const res = await request(app).delete(`/api/perfiles/${createdPerfilId}`);

        expect(res.statusCode).toBe(200);
    });


    test("GET /api/perfiles/99999999 debería devolver 404", async () => {
        const res = await request(app).get("/api/perfiles/99999999");

        expect(res.statusCode).toBe(404);
    });

});