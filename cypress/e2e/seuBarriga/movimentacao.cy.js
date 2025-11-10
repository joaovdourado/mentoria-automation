describe("Movimentação", () => {
  beforeEach(() => {
    cy.visit("http://seubarriga.wcaquino.me/login")
    cy.get('#email').type("joao5295@teste.com")
    cy.get('#senha').type("123456")
    cy.get('.btn').click()
  })

  it("Deve criar movimentação e validar no extrato", () => {
    cy.contains("Criar Movimentação").click()
    cy.get('#descricao').type("Compra de teste")
    cy.get('#tipo').select("DESP")
    cy.get('#data_transacao').type("09/11/2025")
    cy.get('#data_pagamento').type("09/11/2025")
    cy.get('#valor').type("150")
    cy.get('#interessado').type("Maria Teste")
    cy.get('#conta').select(1)
    cy.get('#status_pago').check()
    cy.get('.btn').click()
    cy.get('.alert').should("contain", "Movimentação adicionada com sucesso")
    cy.contains("Resumo Mensal").click()
    cy.contains("Compra de teste").should("exist")
  })
})