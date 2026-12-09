describe("User lifecycle and authorization", () => {
  let id;
  let user;
  beforeEach(() => {
    id = undefined;
    user = { nome: "Portfolio QA", email: `qa-${Date.now()}-${Cypress._.random(100000,999999)}@example.com`, password: "demo-password", administrador: "false" };
    cy.request("POST", "/usuarios", user).then(({status, body}) => {
      id = body._id;
      expect(status).to.eq(201);
      expect(id).to.be.a("string").and.not.be.empty;
    });
  });
  afterEach(() => {
    if (id) cy.request("DELETE", "/usuarios/" + id).its("status").should("eq", 200);
  });
  it("reads and updates a user", () => {
    cy.request("GET", "/usuarios/" + id).then(({body}) => {
      expect(body).to.include({email: user.email, nome: user.nome, administrador: "false"});
      expect(body._id).to.eq(id);
    });
    cy.request("PUT", "/usuarios/" + id, {...user, nome: "Updated QA"}).its("status").should("eq", 200);
    cy.request("GET", "/usuarios/" + id).its("body.nome").should("eq", "Updated QA");
  });
  it("rejects duplicate email", () => {
    cy.request({method:"POST",url:"/usuarios",body:user,failOnStatusCode:false}).its("status").should("eq",400);
  });
  it("rejects missing token and non-admin product creation", () => {
    const product = {nome:"QA product " + user.email, preco:10, descricao:"Demo", quantidade:2};
    cy.request({method:"POST",url:"/produtos",body:product,failOnStatusCode:false}).its("status").should("eq",401);
    cy.request("POST","/login",{email:user.email,password:user.password}).then(({body}) => {
      cy.request({method:"POST",url:"/produtos",body:product,headers:{Authorization:body.authorization},failOnStatusCode:false}).its("status").should("eq",403);
    });
  });
});
