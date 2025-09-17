import { test } from '@playwright/test';
import { LoginPage } from '../page_objects/LoginPage';
import { DashboardPage } from '../page_objects/DashboardPage';
import { PremiosPage } from '../page_objects/PremiosPage';

test('Flujo completo - Login y Creación de premios', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const premiosPage = new PremiosPage(page);

  await loginPage.goto();

  await loginPage.login('admin.12@puntosleal.com', 'Leal2024*');

  await page.waitForURL('**/dashboard/inicio', { timeout: 30000 });
  await page.waitForTimeout(1500);

  await dashboardPage.hoverBeneficiosYClickPremios();

  await page.waitForURL('**/dashboard/beneficios/premios', { timeout: 30000 });
  await page.waitForTimeout(1500);

  await premiosPage.clickCrearPremios();

});