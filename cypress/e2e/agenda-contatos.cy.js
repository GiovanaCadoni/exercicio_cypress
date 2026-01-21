describe('Agenda de Contatos - Testes E2E', () => {
    beforeEach(() => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
    })

    it('Deve incluir um novo contato', () => {
        cy.get('input[type="text"]').type('Maria Silva')
        cy.get('input[type="email"]').type('maria@email.com')
        cy.get('input[type="tel"]').type('11999999999')

        cy.contains('Adicionar').click()

        cy.contains('Maria Silva').should('exist')
        cy.contains('maria@email.com').should('exist')
        cy.contains('11999999999').should('exist')
    })

    it('Deve alterar um contato existente', () => {
        cy.contains('Editar').first().click()

        cy.get('input[type="text"]').clear().type('Maria Alterada')
        cy.get('input[type="email"]').clear().type('alterado@email.com')
        cy.get('input[type="tel"]').clear().type('11888888888')

        cy.contains('Salvar').click()

        cy.contains('Maria Alterada').should('exist')
        cy.contains('alterado@email.com').should('exist')
        cy.contains('11888888888').should('exist')
    })

    it('Deve remover um contato', () => {
        cy.get('button').last().click()
        cy.contains('Maria Alterada').should('not.exist')
    })

})
