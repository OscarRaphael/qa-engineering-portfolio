describe("ServeRest response contract", () => {
  it("validates product collection fields and types", () => {
    cy.request("GET", "/produtos").then(({status, body}) => {
      expect(status).to.eq(200);
      expect(body.quantidade).to.be.a("number");
      expect(body.produtos).to.be.an("array");
      expect(body.quantidade).to.eq(body.produtos.length);
      body.produtos.forEach(product => {
        expect(product._id).to.be.a("string");
        expect(product.nome).to.be.a("string");
        expect(product.descricao).to.be.a("string");
        expect(product.preco).to.be.a("number").and.at.least(1);
        expect(product.quantidade).to.be.a("number").and.at.least(0);
        expect(Number.isInteger(product.preco) && Number.isInteger(product.quantidade)).to.eq(true);
      });
    });
  });
});
