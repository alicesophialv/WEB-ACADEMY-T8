import swaggerJsdoc from "swagger-jsdoc";
import getEnv from "./utils/getEnv.js";

const uuid = { type: "string", format: "uuid" };
const dateTime = { type: "string", format: "date-time" };
const error = (description: string) => ({ description });

const swaggerSpec = swaggerJsdoc({
    definition: {
        openapi: "3.0.0",
        info: {
            title: "ExpAPI",
            version: "1.0.0",
            description:
                "Documentação da API da loja virtual implementada durante o Web Academy.\n\n" +
                "A autenticação é feita por **sessão**: faça o login em `POST /auth/login` e o " +
                "navegador passará a enviar o cookie `connect.sid` nas próximas requisições. " +
                "Administrador de desenvolvimento: `admin@expapi.com` / `admin123`.",
        },
        servers: [{ url: `http://localhost:${getEnv().PORT}/v1` }],
        tags: [
            { name: "Auth", description: "Cadastro, login e logout" },
            { name: "Products", description: "Produtos da loja" },
            { name: "Users", description: "CRUD de usuários (apenas admin)" },
            { name: "Purchases", description: "Carrinho de compras e compras" },
            { name: "Languages", description: "Troca de linguagem via cookie" },
        ],
        components: {
            securitySchemes: {
                cookieAuth: { type: "apiKey", in: "cookie", name: "connect.sid" },
            },
            responses: {
                Unauthorized: error("Usuário não está logado (isAuth)"),
                Forbidden: error("Usuário não é administrador (isAdmin)"),
                NotFound: error("Registro não encontrado"),
                ValidationError: error("Dados inválidos (validação Joi)"),
            },
            schemas: {
                Product: {
                    type: "object",
                    properties: {
                        id: uuid,
                        name: { type: "string", example: "Notebook" },
                        price: { type: "string", example: "3499.90" },
                        stock: { type: "integer", example: 10 },
                        createdAt: dateTime,
                        updatedAt: dateTime,
                    },
                },
                CreateProduct: {
                    type: "object",
                    required: ["name", "price", "stock"],
                    properties: {
                        name: { type: "string", minLength: 3, maxLength: 100, example: "Notebook" },
                        price: { type: "number", minimum: 0, example: 3499.9 },
                        stock: { type: "integer", minimum: 0, example: 10 },
                    },
                },
                User: {
                    type: "object",
                    properties: {
                        id: uuid,
                        name: { type: "string", example: "Maria Silva" },
                        email: { type: "string", format: "email", example: "maria@mail.com" },
                        userTypeId: uuid,
                        createdAt: dateTime,
                        updatedAt: dateTime,
                    },
                },
                CreateUser: {
                    type: "object",
                    required: ["name", "email", "password", "userTypeId"],
                    properties: {
                        name: { type: "string", minLength: 3, maxLength: 100, example: "Maria Silva" },
                        email: { type: "string", format: "email", example: "maria@mail.com" },
                        password: { type: "string", minLength: 6, example: "123456" },
                        userTypeId: {
                            type: "string",
                            format: "uuid",
                            description:
                                "admin: 7edd25c6-c89e-4c06-ae50-c3c32d71b8ad | " +
                                "client: 6a4cda94-fbb6-476b-be29-f4124cae9058",
                            example: "6a4cda94-fbb6-476b-be29-f4124cae9058",
                        },
                    },
                },
                UpdateUser: {
                    type: "object",
                    required: ["name", "email", "userTypeId"],
                    properties: {
                        name: { type: "string", example: "Maria Souza" },
                        email: { type: "string", format: "email", example: "maria@mail.com" },
                        password: { type: "string", minLength: 6, description: "Opcional" },
                        userTypeId: { ...uuid, example: "6a4cda94-fbb6-476b-be29-f4124cae9058" },
                    },
                },
                Signup: {
                    type: "object",
                    required: ["name", "email", "password"],
                    properties: {
                        name: { type: "string", example: "Maria Silva" },
                        email: { type: "string", format: "email", example: "maria@mail.com" },
                        password: { type: "string", minLength: 6, example: "123456" },
                    },
                },
                Login: {
                    type: "object",
                    required: ["email", "password"],
                    properties: {
                        email: { type: "string", format: "email", example: "admin@expapi.com" },
                        password: { type: "string", example: "admin123" },
                    },
                },
                CartItemInput: {
                    type: "object",
                    required: ["productId", "quantity"],
                    properties: {
                        productId: uuid,
                        quantity: { type: "integer", minimum: 1, example: 2 },
                    },
                },
                Cart: {
                    type: "object",
                    properties: {
                        items: {
                            type: "array",
                            items: {
                                type: "object",
                                properties: {
                                    productId: uuid,
                                    name: { type: "string", example: "Notebook" },
                                    price: { type: "number", example: 3499.9 },
                                    quantity: { type: "integer", example: 2 },
                                    subtotal: { type: "number", example: 6999.8 },
                                },
                            },
                        },
                        total: { type: "number", example: 6999.8 },
                    },
                },
                Purchase: {
                    type: "object",
                    properties: {
                        id: uuid,
                        userId: uuid,
                        createdAt: dateTime,
                        updatedAt: dateTime,
                        items: {
                            type: "array",
                            items: {
                                type: "object",
                                properties: {
                                    id: uuid,
                                    productId: uuid,
                                    quantity: { type: "integer", example: 2 },
                                    price: { type: "string", example: "3499.90" },
                                },
                            },
                        },
                    },
                },
                Language: {
                    type: "object",
                    required: ["lang"],
                    properties: {
                        lang: { type: "string", enum: ["pt-BR", "en-US"], example: "en-US" },
                    },
                },
            },
        },
    },
    apis: ["./src/resources/**/*.router.ts"],
});

export default swaggerSpec;
