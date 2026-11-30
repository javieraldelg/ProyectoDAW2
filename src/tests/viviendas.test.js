import request from "supertest";
import app from "../index.js";

describe("Endpoints de /api/viviendas", () => {

    let createdViviendaId;

    test("GET /api/viviendas debería devolver un array y status 200", async () => {
        const res = await request(app).get("/api/viviendas");

        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });


    test("POST /api/viviendas con datos inválidos debería fallar con status 400", async () => {
        const res = await request(app).post("/api/viviendas").send({
            usuario_id: -1,
            ubicacion: "A",
            m2: 5,
            mascota: "si"
        });

        expect(res.statusCode).toBe(400);
        expect(res.body).toHaveProperty("errores");
    });


    test("POST /api/viviendas con datos válidos debería crear la vivienda", async () => {
        const res = await request(app).post("/api/viviendas").send({
            usuario_id: 1,
            ubicacion: "Calle de prueba 123",
            habitaciones: 3,
            m2: 100,
            mascota: true,
            video: "https://example.com/video.mp4"
        });

        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty("id");
        expect(res.body.ubicacion).toBe("Calle de prueba 123");

        createdViviendaId = res.body.id;
    });


    test("GET /api/viviendas/:id debería devolver una vivienda", async () => {
        const res = await request(app)
            .get(`/api/viviendas/${createdViviendaId}`);

        expect(res.statusCode).toBe(200);
        expect(res.body.id).toBe(createdViviendaId);
    });


    test("PATCH /api/viviendas/:id debería actualizar la vivienda", async () => {
        const res = await request(app)
            .patch(`/api/viviendas/${createdViviendaId}`)
            .send({
                ubicacion: "Calle actualizada 456"
            });

        expect(res.statusCode).toBe(200);
        expect(res.body.ubicacion).toBe("Calle actualizada 456");
    });


    test("DELETE /api/viviendas/:id debería eliminar la vivienda creada", async () => {
        const res = await request(app)
            .delete(`/api/viviendas/${createdViviendaId}`);

        expect(res.statusCode).toBe(200);
    });


    test("GET /api/viviendas/99999999 debería devolver 404", async () => {
        const res = await request(app)
            .get("/api/viviendas/99999999");

        expect(res.statusCode).toBe(404);
    });

});