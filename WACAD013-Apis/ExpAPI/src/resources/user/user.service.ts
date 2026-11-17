import { genSalt, hash } from "bcryptjs";
import { prisma } from "../../utils/prismaClient.js";
import type { CreateUserDto, UpdateUserDto, UserDto } from "./user.types.js";

const ROUNDS = 10;

// Campos devolvidos pela API (nunca inclui a senha)
const userSelect = {
    id: true,
    name: true,
    email: true,
    userTypeId: true,
    createdAt: true,
    updatedAt: true,
} as const;

const hashPassword = async (password: string): Promise<string> => {
    const salt = await genSalt(ROUNDS);
    return await hash(password, salt);
};

export const getAllUsers = async (): Promise<UserDto[]> => {
    return await prisma.user.findMany({ select: userSelect, orderBy: { name: "asc" } });
};

export const findUserById = async (id: string): Promise<UserDto | null> => {
    return await prisma.user.findUnique({ where: { id }, select: userSelect });
};

export const findUserByEmail = async (email: string): Promise<UserDto | null> => {
    return await prisma.user.findUnique({ where: { email }, select: userSelect });
};

export const createUser = async (user: CreateUserDto): Promise<UserDto> => {
    return await prisma.user.create({
        data: { ...user, password: await hashPassword(user.password) },
        select: userSelect,
    });
};

export const updateUser = async (id: string, user: UpdateUserDto): Promise<UserDto> => {
    const { password, ...data } = user;
    return await prisma.user.update({
        where: { id },
        data: password ? { ...data, password: await hashPassword(password) } : data,
        select: userSelect,
    });
};

export const deleteUser = async (id: string): Promise<UserDto> => {
    return await prisma.user.delete({ where: { id }, select: userSelect });
};
