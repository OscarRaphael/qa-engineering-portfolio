import { defineConfig, devices } from '@playwright/test'; // Importa configuração e dispositivos.
export default defineConfig({ // Define execução web.
  testDir: './tests', // Localiza cenários.
  reporter: [['list'], ['html', { open: 'never' }]], // Gera relatório.
  use: { baseURL: process.env.WEB_BASE_URL || 'https://www.saucedemo.com', trace: 'retain-on-failure' }, // Configura alvo e evidências.
  projects: [{ name: 'chromium', use: devices['Desktop Chrome'] }, { name: 'firefox', use: devices['Desktop Firefox'] }], // Exercita dois navegadores.
}); // Encerra configuração.
