describe('Cadastro de usuario', () => {
  it('Deve cadastrar um novo usuario com sucesso', () => {
    const random = Math.floor(Math.random()*10000) //Ela gera um número aleatório inteiro entre 0 e 9999

    cy.visit('https://seubarriga.wcaquino.me/cadastro')

    cy.get('#nome').type("João Teste");
    cy.get('#email').type(`joao${random}@teste.com`)
    cy.get('#senha').type("123456")
    cy.get('.btn').click()
    cy.get('.alert').should("contain", "Usuário inserido com sucesso")

  })
})