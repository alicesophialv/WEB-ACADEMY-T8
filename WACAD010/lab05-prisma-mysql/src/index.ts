import { prisma } from "./lib/prisma";

async function main(): Promise<void> {
  await prisma.$connect();

  const [categorias, subcategorias, produtos, clientes, compras] = await Promise.all([
    prisma.categoriaProduto.count(),
    prisma.subcategoriaProduto.count(),
    prisma.produto.count(),
    prisma.cliente.count(),
    prisma.compras.count(),
  ]);

  console.log("Conexão com o MySQL estabelecida com sucesso.");
  console.log("Registros encontrados no banco lab05_compras:");
  console.log(`- Categorias de produto: ${categorias}`);
  console.log(`- Subcategorias de produto: ${subcategorias}`);
  console.log(`- Produtos: ${produtos}`);
  console.log(`- Clientes: ${clientes}`);
  console.log(`- Compras: ${compras}`);
}

main()
  .catch((error: unknown) => {
    console.error("Não foi possível executar a consulta. Confira o .env e aplique a migration.");
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
