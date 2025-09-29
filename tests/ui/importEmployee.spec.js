import { test, expect } from '@playwright/test';
import path from 'path';
import { fileURLToPath } from 'url';

// Obtener la ruta de la carpeta actual
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

test('should import a CSV file', async ({ page }) => {
  await page.goto('http://localhost:5173');

  // Abrir selector de archivo
  await page.getByRole('button', { name: /Importar/i }).click();

  const inputFile = page.locator('input[type="file"]');
  const filePath = path.resolve(__dirname, 'C:/Users/TUF/Desktop/Nath/employees.csv');
  await inputFile.setInputFiles(filePath);

});
