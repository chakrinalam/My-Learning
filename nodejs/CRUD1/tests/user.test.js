const request = require("supertest");
const app = require("../app");

describe("User CRUD API", () => {
  test("GET /users", async () => {
    const response = await request(app).get("/users");

    expect(response.statusCode).toBe(200);
  });

  test("POST /users", async () => {
    const response = await request(app).post("/users").send({
      name: "Charlie",
      age: 21,
    });

    expect(response.statusCode).toBe(201);
  });

  test("PUT /users/1", async () => {
    const response = await request(app).put("/users/1").send({
      age: 30,
    });

    expect(response.statusCode).toBe(200);
  });

  test("DELETE /users/2", async () => {
    const response = await request(app).delete("/users/2");

    expect(response.statusCode).toBe(200);
  });
});
