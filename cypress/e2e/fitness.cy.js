describe('Fitness Tracker E2E', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('debe mostrar el listado de entrenamientos', () => {
    cy.contains('Fitness Tracker').should('be.visible');
    cy.contains('Cardio Intenso').should('be.visible');
    cy.contains('Fuerza Total').should('be.visible');
    cy.contains('Yoga Relajante').should('be.visible');
  });

  it('debe navegar al detalle de un entrenamiento', () => {
    cy.contains('Ver Detalles').first().click();
    cy.url().should('include', '/entrenamiento/1');
    cy.contains('Cardio Intenso').should('be.visible');
  });

  it('debe mostrar los ejercicios y calorías en el detalle', () => {
    cy.visit('/entrenamiento/1');
    cy.contains('Ejercicios').should('be.visible');
    cy.contains('Correr').should('be.visible');
    cy.contains('300 kcal').should('be.visible');
  });

  it('debe volver al inicio desde el detalle', () => {
    cy.visit('/entrenamiento/1');
    cy.contains('Volver a entrenamientos').click();
    cy.url().should('eq', 'http://localhost:3000/');
  });
});