describe("Login", () => {
  it("retorna 200 ao autenticar com credenciais válidas", () => {
    cy.request("POST", "/login", {
      email: "fulano@qa.com",
      password: "teste",
    }).then((response) => {
      expect(response.status).to.equal(200);
      expect(response.body).to.have.property("authorization").that.is.a("string").and.is.not.empty;
    });
  });

  it("retorna 400 quando o corpo está vazio", () => {
    cy.request({
      method: "POST",
      url: "/login",
      body: {},
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.equal(400);
      expect(response.body).to.have.property("email").that.is.a("string");
      expect(response.body).to.have.property("password").that.is.a("string");
    });
  });
});
