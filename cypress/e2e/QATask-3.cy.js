describe('Registration Form Validation', () => {

  beforeEach(() => {
    cy.visit('https://chulo-solutions.github.io/qa-internship/')
  })

  it('TC_01 - Registration successful with valid data', () => {
    cy.get('#username').type('user123')
    cy.get('#password').type('Test@1234')
    cy.get('#creditCard').type('4111111111111111')
    cy.get('#telephone').type('(981) 234-5678')
    cy.get('button[type="submit"]').click()

    cy.on('window:alert', (text) => {
  expect(text).to.equal('Form submitted successfully!')
})
})

  it('TC_02 - Username less than 5 characters', () => {
    cy.get('#username').type('usr1')
    cy.get('#password').type('Test@1234')
    cy.get('#creditCard').type('4111111111111111')
    cy.get('#telephone').type('(981) 234-5678')
    cy.get('button[type="submit"]').click()

    cy.contains('Username').should('be.visible')
  })

  it('TC_03 - Invalid password format', () => {
    cy.get('#username').type('user123')
    cy.get('#password').type('test1234')
    cy.get('#creditCard').type('4111111111111111')
    cy.get('#telephone').type('(981) 234-5678')
    cy.get('button[type="submit"]').click()

    cy.contains('Password').should('be.visible')
  })

  it('TC_04 - Invalid credit card number', () => {
    cy.get('#username').type('user123')
    cy.get('#password').type('Test@1234')
    cy.get('#creditCard').type('1234567890123456')
    cy.get('#telephone').type('(981) 234-5678')
    cy.get('button[type="submit"]').click()

    cy.contains('Credit').should('be.visible')
  })

  it('TC_05 - Invalid phone number format', () => {
    cy.get('#username').type('user123')
    cy.get('#password').type('Test@1234')
    cy.get('#creditCard').type('4111111111111111')
    cy.get('#telephone').type('9812345678')
    cy.get('button[type="submit"]').click()

    cy.contains('Telephone').should('be.visible')
  })

})
