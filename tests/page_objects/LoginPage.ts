import type { Page} from "@playwright/test";

export class LoginPage {
  private page: Page;
  private emailInput;
  private passwordInput;
  private loginButton;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByRole("textbox", {
      name: "Escribe tu correo electrónico",
    });
    this.passwordInput = page.getByRole("textbox", {
      name: "Escribe tu contraseña",
    });
    this.loginButton = page.locator(
      "button.btn.btn-primary.rounded-both.w-full"
    );
  }

  private logStep(step: string, startTime: number) {
    const endTime = Date.now();
    console.log(`✅ ${step} (⏱️ ${endTime - startTime} ms)`);
  }

  // Ir a la página de login
  async goto(baseUrl: string) {
    console.log(`🌍 [LoginPage] Navegando a: ${baseUrl}`);
    const start = Date.now();
    await this.page.goto(baseUrl);
    await this.page.waitForLoadState("domcontentloaded");
    await this.page.waitForTimeout(1000);
    this.logStep("Página de login cargada", start);
  }

  //Llenar input lentamente
  private async typeSlow(locator: import('@playwright/test').Locator, text: string, delayMs = 150) {
    for (const char of text) {
      await locator.pressSequentially(char, { delay: delayMs });
    }
  }

  async login(email: string, password: string) {
    // Email
    let start = Date.now();
    console.log(`✍️ [LoginPage] Ingresando email: ${email}`);
    await this.emailInput.waitFor({ state: "visible", timeout: 10000 });
    await this.typeSlow(this.emailInput, email);
    await this.page.waitForTimeout(500);
    this.logStep("Correo ingresado", start);

    // Password
    start = Date.now();
    console.log("✍️ [LoginPage] Ingresando contraseña...");
    await this.passwordInput.waitFor({ state: "visible", timeout: 10000 });
    await this.typeSlow(this.passwordInput, password);
    await this.page.waitForTimeout(500);
    this.logStep("Contraseña ingresada", start);

    // Botón
    start = Date.now();
    console.log("🖱️ [LoginPage] Intentando clic en botón de login...");
    await this.loginButton.waitFor({ state: "visible", timeout: 10000 });
    await this.page.waitForTimeout(500);

    const isEnabled = await this.loginButton.isEnabled();
    if (!isEnabled) {
      throw new Error("❌ Botón de login está deshabilitado, no se puede hacer clic.");
    }

    try {
      await this.loginButton.click({ timeout: 10000, force: true });
      this.logStep("Clic normal en botón de login", start);
    } catch {
      console.log("⚠️ [LoginPage] Clic normal falló, probando con evaluate...");
      await this.page.evaluate(() => {
        document
          .querySelector<HTMLButtonElement>(
            "button.btn.btn-primary.rounded-both.w-full"
          )
          ?.click();
      });
      this.logStep("Clic forzado mediante evaluate", start);
    }

    // Verificar si de verdad se disparó la navegación
    start = Date.now();
    console.log("⏳ [LoginPage] Esperando redirección...");
    await this.page.waitForTimeout(1000);
    await this.page.waitForURL("**/dashboard/inicio**", { timeout: 10000 });
    this.logStep("Login exitoso, dashboard cargado", start);
  }
}