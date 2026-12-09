describe("Carrinhos", () => {
  it("retorna 200 com a lista de carrinhos", () => {
    cy.request("GET", "/carrinhos").then((response) => {
      expect(response.status).to.equal(200);
      expect(response.body).to.have.property("carrinhos").that.is.an("array");
      expect(response.body).to.have.property("quantidade", response.body.carrinhos.length);
    });
  });
});
