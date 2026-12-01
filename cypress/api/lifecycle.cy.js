describe("User lifecycle and authorization", () => { // Agrupa os testes de ciclo de vida.
  let id; // Guarda apenas o ID criado pelo teste.
  let user; // Guarda os dados exclusivos do cenário.
  beforeEach(() => { // Prepara uma conta independente.
    id = undefined; // Limpa a referência anterior.
    user = { nome: "Portfolio QA", email: `qa-${Date.now()}-${Cypress._.random(100000,999999)}@example.com`, password: "demo-password", administrador: "false" }; // Gera dados fictícios.
    cy.request("POST", "/usuarios", user).then(({status, body}) => { // Cria a conta.
      id = body._id; // Guarda o identificador para limpeza.
      expect(status).to.eq(201); // Valida criação.
      expect(id).to.be.a("string").and.not.be.empty; // Valida o tipo do identificador.
    }); // Encerra a criação.
  }); // Encerra a preparação.
  afterEach(() => { // Remove somente a conta criada.
    if (id) cy.request("DELETE", "/usuarios/" + id).its("status").should("eq", 200); // Confirma limpeza.
  }); // Encerra a limpeza.
  it("reads and updates a user", () => { // Valida leitura e atualização.
    cy.request("GET", "/usuarios/" + id).then(({body}) => { // Consulta a conta.
      expect(body).to.include({email: user.email, nome: user.nome, administrador: "false"}); // Valida os campos do contrato.
      expect(body._id).to.eq(id); // Confirma identidade.
    }); // Encerra a leitura.
    cy.request("PUT", "/usuarios/" + id, {...user, nome: "Updated QA"}).its("status").should("eq", 200); // Atualiza o nome.
    cy.request("GET", "/usuarios/" + id).its("body.nome").should("eq", "Updated QA"); // Confirma persistência.
  }); // Encerra o cenário.
  it("rejects duplicate email", () => { // Exercita unicidade.
    cy.request({method:"POST",url:"/usuarios",body:user,failOnStatusCode:false}).its("status").should("eq",400); // Valida rejeição.
  }); // Encerra o cenário.
  it("rejects missing token and non-admin product creation", () => { // Exercita autorização.
    const product = {nome:"QA product " + user.email, preco:10, descricao:"Demo", quantidade:2}; // Define produto fictício.
    cy.request({method:"POST",url:"/produtos",body:product,failOnStatusCode:false}).its("status").should("eq",401); // Valida ausência de token.
    cy.request("POST","/login",{email:user.email,password:user.password}).then(({body}) => { // Autentica usuário comum.
      cy.request({method:"POST",url:"/produtos",body:product,headers:{Authorization:body.authorization},failOnStatusCode:false}).its("status").should("eq",403); // Valida restrição administrativa.
    }); // Encerra autenticação.
  }); // Encerra cenário.
}); // Encerra suíte.
