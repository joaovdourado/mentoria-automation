describe("Login inválido", () => {
  it("Deve exibir erro ao logar com senha incorreta", () => {
    cy.visit("http://seubarriga.wcaquino.me/login");

    cy.get("#email").type("joao5295@teste.com");
    cy.get("#senha").type("senhaErrada");
    cy.get(".btn").click();

    cy.get(".alert").should("contain", "Problemas com o login do usuário");
  });
});

describe("Login válido", () => {
  it("Deve logar com sucesso", () => {
    cy.visit("http://seubarriga.wcaquino.me/login");

    cy.get('#email').type("joao5295@teste.com");
    cy.get('#senha').type("123456");
    cy.get('.btn').click();

    cy.get('.alert').should("contain", "Bem vindo");
  });
});