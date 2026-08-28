import { Router } from "express";
import { getUsers, getUserById, createUser, updateUser, deleteUser, uploadUserDocument } from "../controllers/users.controller.js";
import upload from "../middlewares/upload.middleware.js";

const router = Router();

/**
 * @swagger
 * /api/users:
 *  get:
 *    summary: Obtener todos los usuarios
 *    description: Devuelve el listado completo de usuarios disponibles
 *    tags:
 *      - Users
 *    responses:
 *      200:
 *        description: Lista de usuarios
 *        content:
 *          application/json:
 *            schema:
 *              $ref: "#/components/schemas/UsersResponse"
 */
router.get("/", getUsers);
/**
 * @swagger
 * /api/users/{uid}:
 *  get:
 *    summary: Obtener un usuario por ID
 *    description: Devuelve un usuario especifico a traves de su ID
 *    tags:
 *      - Users
 *    parameters:
 *      - in: path
 *        name: uid
 *        required: true
 *        description: ID del usuario
 *        schema:
 *          type: string
 *        example: 6a46646de068d46fc6bbda5a
 *    responses:
 *      200:
 *        description: Obtener usuario por id
 *        content:
 *          application/json:
 *            schema:
 *              $ref: "#/components/schemas/UserResponse"
 *      404:
 *        description: Usuario no encontrado
 *        content:
 *          application/json:
 *            schema:
 *              $ref: "#/components/schemas/ErrorResponse"
 */
router.get("/:uid", getUserById);
/**
 * @swagger
 * /api/users:
 *  post:
 *    summary: Crear un usuario
 *    description: Crea un usuario con los datos solicitados
 *    tags:
 *      - Users
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            $ref: "#/components/schemas/UserInput"
 *    responses:
 *      201:
 *        description: Usuario agregado correctamente
 *        content:
 *          application/json:
 *            schema:
 *              $ref: "#/components/schemas/UserResponse"
 *      400:
 *        description: Datos invalidos o incompletos
 *        content:
 *          application/json:
 *            schema:
 *              $ref: "#/components/schemas/ErrorResponse"
 */
router.post("/", createUser);
/**
 * @swagger
 * /api/users/{uid}:
 *  put:
 *    summary: Actualizar un usuario
 *    description: Actualiza un usuario por ID
 *    tags:
 *      - Users
 *    parameters:
 *      - in: path
 *        name: uid
 *        required: true
 *        description: ID del usuario
 *        schema:
 *          type: string
 *        example: 6a46646de068d46fc6bbda5a
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            $ref: "#/components/schemas/UserInput"
 *    responses:
 *      200:
 *        description: Usuario actualizado
 *        content:
 *          application/json:
 *            schema:
 *              $ref: "#/components/schemas/UserResponse"
 *      404:
 *        description: Usuario no encontrado
 *        content:
 *          application/json:
 *            schema:
 *              $ref: "#/components/schemas/ErrorResponse"
 */
router.put("/:uid", updateUser);
/**
 * @swagger
 * /api/users/{uid}:
 *  delete:
 *    summary: Eliminar un usuario
 *    description: Elimina un usuario por ID
 *    tags:
 *      - Users
 *    parameters:
 *      - in: path
 *        name: uid
 *        required: true
 *        description: ID del usuario
 *        schema:
 *          type: string
 *        example: 6a46646de068d46fc6bbda5a
 *    responses:
 *      200:
 *        description: Usuario eliminado
 *        content:
 *          application/json:
 *            schema:
 *              $ref: "#/components/schemas/UserResponse"
 *      404:
 *        description: Usuario no encontrado
 *        content:
 *          application/json:
 *            schema:
 *              $ref: "#/components/schemas/ErrorResponse"
 */
router.delete("/:uid", deleteUser);
/**
 * @swagger
 * /api/users/{uid}/documents:
 *  post:
 *    summary: Cargar un documento de usuario
 *    description: Recibe un archivo PDF y lo asocia al usuario indicado.
 *    tags:
 *      - Users
 *    parameters:
 *      - in: path
 *        name: uid
 *        required: true
 *        description: ID del usuario al que se asociará el documento.
 *        schema:
 *          type: string
 *    requestBody:
 *      required: true
 *      content:
 *        multipart/form-data:
 *          schema:
 *            type: object
 *            required:
 *              - document
 *              - type
 *            properties:
 *              document:
 *                type: string
 *                format: binary
 *                description: Archivo PDF de hasta 5 MB.
 *              type:
 *                type: string
 *                example: user_document
 *                description: Tipo funcional del documento.
 *    responses:
 *      201:
 *        description: Documento agregado correctamente.
 *        content:
 *          application/json:
 *            schema:
 *              $ref: "#/components/schemas/UserResponse"
 *      400:
 *        description: Archivo faltante, tipo de archivo inválido, tamaño excedido o tipo de documento inválido.
 *        content:
 *          application/json:
 *            schema:
 *              $ref: "#/components/schemas/ErrorResponse"
 *      404:
 *        description: Usuario no encontrado.
 *        content:
 *          application/json:
 *            schema:
 *              $ref: "#/components/schemas/ErrorResponse"
 */
router.post("/:uid/documents", upload.single("document"), uploadUserDocument);

export default router;
