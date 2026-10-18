-- CreateTable
CREATE TABLE `categoria_produto` (
    `idcategoria_produto` INTEGER NOT NULL AUTO_INCREMENT,
    `nome` VARCHAR(255) NOT NULL,

    PRIMARY KEY (`idcategoria_produto`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `subcategoria_produto` (
    `idsubcategoria_produto` INTEGER NOT NULL AUTO_INCREMENT,
    `nome` VARCHAR(50) NOT NULL,
    `categoria_produto_idcategoria_produto` INTEGER NOT NULL,

    PRIMARY KEY (`idsubcategoria_produto`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `produto` (
    `idproduto` INTEGER NOT NULL AUTO_INCREMENT,
    `modelo` VARCHAR(25) NOT NULL,
    `fabricante` VARCHAR(25) NOT NULL,
    `preço_base` DECIMAL(10, 2) NOT NULL,
    `estoque` INTEGER NOT NULL,
    `subcategoria_produto_idsubcategoria_produto` INTEGER NOT NULL,

    PRIMARY KEY (`idproduto`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `itens_estoque` (
    `numero_serie` VARCHAR(100) NOT NULL,
    `status` VARCHAR(45) NOT NULL,
    `produto_idproduto` INTEGER NOT NULL,

    PRIMARY KEY (`numero_serie`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `cliente` (
    `cpf` VARCHAR(11) NOT NULL,
    `nome` VARCHAR(255) NOT NULL,
    `email` VARCHAR(255) NOT NULL,
    `data_de_nascimento` VARCHAR(30) NOT NULL,
    `telefone` VARCHAR(15) NULL,

    PRIMARY KEY (`cpf`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `endereço` (
    `idendereço` INTEGER NOT NULL AUTO_INCREMENT,
    `numero` INTEGER NOT NULL,
    `rua` VARCHAR(45) NOT NULL,
    `bairro` VARCHAR(45) NOT NULL,
    `cidade` VARCHAR(45) NOT NULL,
    `estado` VARCHAR(45) NOT NULL,
    `pais` VARCHAR(45) NOT NULL,
    `cep` VARCHAR(8) NOT NULL,
    `cliente_cpf` VARCHAR(11) NOT NULL,

    PRIMARY KEY (`idendereço`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `compras` (
    `id_compra` INTEGER NOT NULL AUTO_INCREMENT,
    `data_compra` DATE NULL,
    `desconto` DECIMAL(10, 2) NULL,
    `itens_estoque_numero_serie` VARCHAR(100) NULL,
    `endereço_idendereço` INTEGER NOT NULL,

    PRIMARY KEY (`id_compra`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `item_compra` (
    `iditem_compra` INTEGER NOT NULL AUTO_INCREMENT,
    `quantidade` INTEGER NOT NULL,
    `compras_id_compra` INTEGER NOT NULL,
    `itens_estoque_numero_serie` VARCHAR(100) NOT NULL,

    PRIMARY KEY (`iditem_compra`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `subcategoria_produto` ADD CONSTRAINT `subcategoria_produto_categoria_produto_idcategoria_produto_fkey` FOREIGN KEY (`categoria_produto_idcategoria_produto`) REFERENCES `categoria_produto`(`idcategoria_produto`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `produto` ADD CONSTRAINT `produto_subcategoria_produto_idsubcategoria_produto_fkey` FOREIGN KEY (`subcategoria_produto_idsubcategoria_produto`) REFERENCES `subcategoria_produto`(`idsubcategoria_produto`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `itens_estoque` ADD CONSTRAINT `itens_estoque_produto_idproduto_fkey` FOREIGN KEY (`produto_idproduto`) REFERENCES `produto`(`idproduto`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `endereço` ADD CONSTRAINT `endereço_cliente_cpf_fkey` FOREIGN KEY (`cliente_cpf`) REFERENCES `cliente`(`cpf`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `compras` ADD CONSTRAINT `compras_endereço_idendereço_fkey` FOREIGN KEY (`endereço_idendereço`) REFERENCES `endereço`(`idendereço`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `compras` ADD CONSTRAINT `compras_itens_estoque_numero_serie_fkey` FOREIGN KEY (`itens_estoque_numero_serie`) REFERENCES `itens_estoque`(`numero_serie`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `item_compra` ADD CONSTRAINT `item_compra_compras_id_compra_fkey` FOREIGN KEY (`compras_id_compra`) REFERENCES `compras`(`id_compra`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `item_compra` ADD CONSTRAINT `item_compra_itens_estoque_numero_serie_fkey` FOREIGN KEY (`itens_estoque_numero_serie`) REFERENCES `itens_estoque`(`numero_serie`) ON DELETE RESTRICT ON UPDATE CASCADE;
