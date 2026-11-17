import { genSalt, hash } from "bcryptjs";
import { prisma } from "../src/utils/prismaClient.js";
import { UserTypes } from "../src/resources/userType/userType.constants.js";

async function main() {
    await prisma.userType.createMany({
        data: [
            { id: UserTypes.ADMIN, label: "admin" },
            { id: UserTypes.CLIENT, label: "client" },
        ],
        skipDuplicates: true,
    });

    // Administrador inicial (apenas para desenvolvimento), necessário para
    // acessar as rotas protegidas pelo middleware isAdmin
    await prisma.user.upsert({
        where: { email: "admin@expapi.com" },
        update: {},
        create: {
            name: "Administrador",
            email: "admin@expapi.com",
            password: await hash("admin123", await genSalt(10)),
            userTypeId: UserTypes.ADMIN,
        },
    });
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
