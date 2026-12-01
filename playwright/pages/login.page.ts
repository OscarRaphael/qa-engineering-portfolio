import type { Page } from '@playwright/test'; // Importa tipo de página.
export class LoginPage { // Encapsula a autenticação.
  constructor(private readonly page: Page) {} // Recebe a página.
  async login(username: string, password: string) { // Executa login.
    await this.page.goto('/'); // Abre aplicação.
    await this.page.getByPlaceholder('Username').fill(username); // Preenche usuário.
    await this.page.getByPlaceholder('Password').fill(password); // Preenche senha.
    await this.page.getByRole('button', {name:'Login'}).click(); // Envia formulário.
  } // Encerra ação.
} // Encerra objeto.
