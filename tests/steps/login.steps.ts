import { Given, When, Then, setDefaultTimeout } from '@cucumber/cucumber';
import { LoginPage } from '../page_objects/LoginPage';
import dotenv from 'dotenv';

dotenv.config();
setDefaultTimeout(30 * 1000);

let loginPage: LoginPage;

function getEnvVar(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`❌ Variable de entorno "${key}" no encontrada en .env`);
  }
  return value;
}

Given('que estoy en la página de login', async function () {
  loginPage = new LoginPage(this.page);

  const baseUrl = getEnvVar('BASE_URL');
  await loginPage.goto(baseUrl);
});

When('ingreso el email y la contraseña válidos', async function () {
  const email = getEnvVar('TEST_USER_EMAIL');
  const password = getEnvVar('TEST_USER_PASSWORD');

  await loginPage.login(email, password);
});

Then('debería ver el dashboard', async function () {
  await this.page.waitForURL('**/dashboard/inicio', { timeout: 15000 });
});