describe("ServeRest response contract", () => { // Agrupa verificações estruturais do contrato.
  it("validates product collection fields and types", () => { // Valida estrutura documentada da listagem.
    cy.request("GET", "/produtos").then(({status, body}) => { // Consulta a coleção.
      expect(status).to.eq(200); // Confirma sucesso.
      expect(body.quantidade).to.be.a("number"); // Valida tipo da quantidade.
      expect(body.produtos).to.be.an("array"); // Valida tipo da coleção.
      expect(body.quantidade).to.eq(body.produtos.length); // Confirma consistência.
      body.produtos.forEach(product => { // Verifica cada registro retornado.
        expect(product._id).to.be.a("string"); // Valida identificador.
        expect(product.nome).to.be.a("string"); // Valida nome.
        expect(product.descricao).to.be.a("string"); // Valida descrição.
        expect(product.preco).to.be.a("number").and.at.least(1); // Valida preço mínimo.
        expect(product.quantidade).to.be.a("number").and.at.least(0); // Valida estoque.
        expect(Number.isInteger(product.preco) && Number.isInteger(product.quantidade)).to.eq(true); // Confirma valores inteiros.
      }); // Encerra validação de registros.
    }); // Encerra consulta.
  }); // Encerra cenário.
}); // Encerra suíte.
