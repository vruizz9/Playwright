Feature: Login en la plataforma Leal

  @login
  Scenario: Login exitoso
    Given que estoy en la página de login
    When ingreso el email y la contraseña válidos
    Then debería ver el dashboard
