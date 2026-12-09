describe("Usuários", () => {
  it("retorna 200 com a lista de usuários", () => {
    cy.request("GET", "/usuarios").then((response) => {
      expect(response.status).to.equal(200);
      expect(response.body).to.have.property("usuarios").that.is.an("array");
      expect(response.body).to.have.property("quantidade", response.body.usuarios.length);
    });
  });
});
