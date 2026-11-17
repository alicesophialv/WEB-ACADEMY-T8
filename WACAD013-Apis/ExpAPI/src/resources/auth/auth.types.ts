import type { CreateUserDto } from "../user/user.types.js";

// No signup o cliente não escolhe o tipo: sempre será CLIENT
export type SignupDto = Omit<CreateUserDto, "userTypeId">;

export type LoginDto = Pick<CreateUserDto, "email" | "password">;
