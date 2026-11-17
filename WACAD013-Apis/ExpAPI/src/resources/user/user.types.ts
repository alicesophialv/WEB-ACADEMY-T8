import type { User } from "../../generated/prisma/client.js";

// Dados enviados pelo cliente para criar um usuário
export type CreateUserDto = Pick<User, "name" | "email" | "password" | "userTypeId">;

// Dados enviados pelo cliente para atualizar um usuário (senha opcional)
export type UpdateUserDto = Pick<User, "name" | "email" | "userTypeId"> & {
    password?: string;
};

// Usuário devolvido pela API: tipo User sem a propriedade password
export type UserDto = Omit<User, "password">;
