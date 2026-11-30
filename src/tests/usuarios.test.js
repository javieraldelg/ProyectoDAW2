import request from "supertest";
import app from "../index.js";

describe("Endpoints de /api/usuarios", () => {
    let createdUserId;

    test("GET /api/usuarios debería devolver un array y status 200", async () => {
        const res = await request(app).get("/api/usuarios");

        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });

    test("POST /api/usuarios con email inválido debería fallar con status 400", async () => {
        const res = await request(app).post("/api/usuarios").send({
            email: "esto-no-es-un-email",
            password: "123",
        });

        expect(res.statusCode).toBe(400);
        expect(res.body).toHaveProperty("errores");
    });

    test("POST /api/usuarios con datos válidos debería crear el usuario", async () => {
        const res = await request(app).post("/api/usuarios").send({
            email: "test.jest@homeswap.com",
            password: "passowrd123",
            role: "USER",
        });

        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty("id");
        expect(res.body.email).toBe("test.jest@homeswap.com");

        createdUserId = res.body.id;
    });

    test("PATCH /api/usuarios/:id debería actualizar solo el rol", async () => {
        const res = await request(app)
            .patch(`/api/usuarios/${createdUserId}`)
            .send({ role: "ADMIN"});
        
        expect(res.statusCode).toBe(200);
        expect(res.body.role).toBe("ADMIN");
    });

    test("DELETE /api/usuarios/:id debería eliminar el usuario creado", async () => {
        const res = await request(app).delete(`/api/usuarios/${createdUserId}`);

        expect(res.statusCode).toBe(200);
    });

    test("GET /api/usuarios/99999999 debería devolver 404", async () => {
        const res = await request(app).get("/api/usuarios/99999999");

        expect(res.statusCode).toBe(404);
    });
});