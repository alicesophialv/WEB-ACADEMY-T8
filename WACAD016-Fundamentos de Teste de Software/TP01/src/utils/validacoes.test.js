const {
  firstName,
  checkStockAvailability,
  calculateTotalPrice,
} = require("./validacoes");

describe("firstName", () => {
  describe("quando o nome possui apenas uma palavra", () => {
    it("deve retornar o próprio nome", () => {
      expect(firstName("Alice")).toBe("Alice");
    });

    it("deve retornar o nome sem os espaços nas extremidades", () => {
      expect(firstName("  Alice  ")).toBe("Alice");
    });
  });

  describe("quando o nome é composto por várias palavras", () => {
    it("deve retornar apenas o primeiro nome de um nome com duas palavras", () => {
      expect(firstName("Alice Vieira")).toBe("Alice");
    });

    it("deve retornar apenas o primeiro nome de um nome com três ou mais palavras", () => {
      expect(firstName("Alice Sophia Lima Vieira")).toBe("Alice");
    });

    it("não deve conter espaços no resultado", () => {
      expect(firstName("Maria da Silva")).not.toMatch(/\s/);
    });

    it("deve ignorar espaços no início do nome", () => {
      expect(firstName("   Maria da Silva")).toBe("Maria");
    });

    it("deve tratar vários espaços seguidos entre as palavras", () => {
      expect(firstName("João    Pedro")).toBe("João");
    });

    it("deve preservar acentos e caracteres especiais do primeiro nome", () => {
      expect(firstName("Ângela Müller")).toBe("Ângela");
      expect(firstName("Ana-Clara Souza")).toBe("Ana-Clara");
    });
  });

  describe("quando o nome é vazio", () => {
    it("deve retornar uma string vazia para string vazia", () => {
      expect(firstName("")).toBe("");
    });

    it("deve retornar uma string vazia para string composta só por espaços", () => {
      expect(firstName("     ")).toBe("");
    });
  });

  it("deve retornar sempre uma string", () => {
    expect(typeof firstName("Carlos Alberto")).toBe("string");
  });
});

describe("checkStockAvailability", () => {
  describe("quando a quantidade desejada está disponível", () => {
    it.each([
      ["laptop", 1],
      ["smartphone", 19],
      ["headphone", 3],
      ["tablet", 7],
    ])("deve retornar true para %s com quantidade %i", (product, quantity) => {
      expect(checkStockAvailability(product, quantity)).toBe(true);
    });

    it.each([
      ["laptop", 10],
      ["smartphone", 20],
      ["headphone", 5],
      ["tablet", 15],
    ])(
      "deve retornar true para %s quando a quantidade é exatamente o estoque (%i)",
      (product, quantity) => {
        expect(checkStockAvailability(product, quantity)).toBe(true);
      }
    );
  });

  describe("quando a quantidade desejada excede o estoque", () => {
    it.each([
      ["laptop", 11],
      ["smartphone", 21],
      ["headphone", 6],
      ["tablet", 100],
    ])("deve retornar false para %s com quantidade %i", (product, quantity) => {
      expect(checkStockAvailability(product, quantity)).toBe(false);
    });
  });

  describe("quando o produto está sem estoque", () => {
    it("deve retornar false para book, que tem estoque zero", () => {
      expect(checkStockAvailability("book", 1)).toBe(false);
    });
  });

  describe("quando o produto não existe no estoque", () => {
    it("deve retornar false para um produto não cadastrado", () => {
      expect(checkStockAvailability("televisao", 1)).toBe(false);
    });

    it("deve diferenciar maiúsculas de minúsculas no tipo do produto", () => {
      expect(checkStockAvailability("Laptop", 1)).toBe(false);
    });

    it("não deve considerar propriedades herdadas de Object como produtos", () => {
      expect(checkStockAvailability("toString", 1)).toBe(false);
    });
  });

  describe("quando a quantidade é inválida", () => {
    it("deve retornar false para quantidade zero", () => {
      expect(checkStockAvailability("laptop", 0)).toBe(false);
    });

    it("deve retornar false para quantidade negativa", () => {
      expect(checkStockAvailability("laptop", -2)).toBe(false);
    });

    it("deve retornar false para quantidade não inteira", () => {
      expect(checkStockAvailability("laptop", 1.5)).toBe(false);
    });

    it("deve retornar false quando a quantidade não é um número", () => {
      expect(checkStockAvailability("laptop", "2")).toBe(false);
      expect(checkStockAvailability("laptop", undefined)).toBe(false);
      expect(checkStockAvailability("laptop", NaN)).toBe(false);
    });
  });

  it("deve retornar sempre um booleano", () => {
    expect(typeof checkStockAvailability("tablet", 2)).toBe("boolean");
    expect(typeof checkStockAvailability("inexistente", 2)).toBe("boolean");
  });
});

describe("calculateTotalPrice", () => {
  describe("quando o array possui produtos", () => {
    it("deve calcular o total do exemplo da documentação (10*2 + 15*2 + 20*1 = 70)", () => {
      const products = [
        { name: "Product 1", price: 10, quantity: 2 },
        { name: "Product 2", price: 15, quantity: 2 },
        { name: "Product 3", price: 20, quantity: 1 },
      ];
      expect(calculateTotalPrice(products)).toBe(70);
    });

    it("deve multiplicar o preço pela quantidade quando há um único produto", () => {
      expect(
        calculateTotalPrice([{ name: "Caneta", price: 2.5, quantity: 4 }])
      ).toBe(10);
    });

    it("deve somar todos os produtos, e não apenas o último", () => {
      const products = [
        { name: "A", price: 100, quantity: 1 },
        { name: "B", price: 1, quantity: 1 },
      ];
      expect(calculateTotalPrice(products)).toBe(101);
    });

    it("deve lidar com preços decimais sem erro de arredondamento relevante", () => {
      const products = [
        { name: "A", price: 0.1, quantity: 1 },
        { name: "B", price: 0.2, quantity: 1 },
      ];
      expect(calculateTotalPrice(products)).toBeCloseTo(0.3, 2);
    });

    it("deve contribuir com zero para produtos com quantidade zero", () => {
      const products = [
        { name: "A", price: 50, quantity: 0 },
        { name: "B", price: 10, quantity: 3 },
      ];
      expect(calculateTotalPrice(products)).toBe(30);
    });

    it("deve contribuir com zero para produtos com preço zero (brinde)", () => {
      const products = [
        { name: "Brinde", price: 0, quantity: 5 },
        { name: "B", price: 10, quantity: 1 },
      ];
      expect(calculateTotalPrice(products)).toBe(10);
    });

    it("não deve alterar o array de produtos recebido", () => {
      const products = [
        { name: "A", price: 10, quantity: 2 },
        { name: "B", price: 5, quantity: 1 },
      ];
      const copia = structuredClone(products);
      calculateTotalPrice(products);
      expect(products).toEqual(copia);
    });
  });

  describe("quando o array está vazio", () => {
    it("deve retornar 0", () => {
      expect(calculateTotalPrice([])).toBe(0);
    });
  });

  it("deve retornar sempre um número", () => {
    expect(
      typeof calculateTotalPrice([{ name: "A", price: 3, quantity: 3 }])
    ).toBe("number");
  });
});
