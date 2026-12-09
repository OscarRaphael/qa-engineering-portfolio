describe("Produtos", () => {
  it("retorna 200 com a lista de produtos", () => {
    cy.request("GET", "/produtos").then((response) => {
      expect(response.status).to.equal(200);
      expect(response.body).to.have.property("produtos").that.is.an("array");
      expect(response.body).to.have.property("quantidade", response.body.produtos.length);
    });
  });
});
