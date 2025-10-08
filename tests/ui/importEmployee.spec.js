import { test, expect } from '@playwright/test';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

test('should import a CSV file', async ({ page }) => {
  const baseURL = test.info().project.use.baseURL+"employees" ;
  
  await page.goto(baseURL);

  await page.getByRole('button', { name: /Importar/i }).click();

  const inputFile = page.locator('input[type="file"]');
  const filePath = path.resolve(__dirname, 'C:/Users/TUF/Desktop/Nath/employees.csv');
  await inputFile.setInputFiles(filePath);
});
