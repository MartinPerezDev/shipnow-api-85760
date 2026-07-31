import { expect } from "chai";
import supertest from "supertest";
import app from "../src/app.js";

const requester = supertest(app);


// Con fines didácticos pongo cada validación en un it() individual, pero aclaro que
// en un entorno profesional, el describe("Testing funcional del módulo Mocking"), se podría resumir en un solo it()
describe("Testing funcional del módulo Mocking", () => {

    it("Debe responder con código HTTP 200", async () => {

        const response = await requester.get("/api/mocks/mockingorders");

        expect(response.status).to.equal(200);

    });

    it("Debe devolver un objeto como respuesta", async () => {

        const response = await requester.get("/api/mocks/mockingorders");

        expect(response.body).to.be.an("object");

    });

    it("Debe contener las propiedades status y payload", async () => {

        const response = await requester.get("/api/mocks/mockingorders");

        expect(response.body).to.have.property("status");
        expect(response.body).to.have.property("payload");

    });

    it("Payload debe ser un arreglo", async () => {

        const response = await requester.get("/api/mocks/mockingorders");

        expect(response.body.payload).to.be.an("array");

    });

    it("Payload no debe estar vacío", async () => {

        const response = await requester.get("/api/mocks/mockingorders");

        expect(response.body.payload).to.not.be.empty;

    });

    it("Cada orden debe tener store, items y total", async () => {

        const response = await requester.get("/api/mocks/mockingorders");

        const primeraOrden = response.body.payload[0];

        expect(primeraOrden).to.have.property("store");
        expect(primeraOrden).to.have.property("items");
        expect(primeraOrden).to.have.property("total");

    });

});