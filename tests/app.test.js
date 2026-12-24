// Import Supertest to send HTTP requests to our API.
const request = require("supertest");

// Import the existing Express application.
const app = require("../app");

// Group related API tests.
describe("Node.js API Tests", () => {

  // TEST 1: Check whether the root endpoint works.
  test("GET / should return success message", async () => {

    // Send a GET request to the root endpoint.
    const response = await request(app).get("/");

    // Verify that the server returns HTTP 200.
    expect(response.statusCode).toBe(200);

    // Verify that the correct message is returned.
    expect(response.body.message).toBe("Node API is working!");
  });

  // TEST 2: Check whether invalid user input is rejected.
  test("POST /users should reject empty name", async () => {

    // Send a POST request with an empty name.
    const response = await request(app)
      .post("/users")
      .send({ name: "" });

    // Invalid input should return HTTP 400.
    expect(response.statusCode).toBe(400);

    // Verify that the API returns the correct error message.
    expect(response.body.error).toBe("Valid name required");
  });

});