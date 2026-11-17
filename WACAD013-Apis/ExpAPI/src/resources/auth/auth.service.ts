import { compare } from "bcryptjs";
import { prisma } from "../../utils/prismaClient.js";
import type { User } from "../../generated/prisma/client.js";
import type { LoginDto } from "./auth.types.js";

// Hash bcrypt válido usado quando o e-mail não existe, para que o tempo de
// resposta seja parecido e não revele quais e-mails estão cadastrados
const FAKE_HASH = "$2b$10$CwTycUXWue0Thq9StjUM0uJ8DPLKXt1FYlwYpQW2G3cAwjKoh2WZe";

export const checkCredentials = async (data: LoginDto): Promise<User | null> => {
    const user = await prisma.user.findUnique({ where: { email: data.email } });
    const ok = await compare(data.password, user ? user.password : FAKE_HASH);
    return ok ? user : null;
};
