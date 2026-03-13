import { test, expect } from '@playwright/test';

test.describe('The Internet Herokuapp Tests', () => {

  test('1. Form Authentication: успішний логін', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');
    
    await page.fill('#username', 'tomsmith');
    await page.fill('#password', 'SuperSecretPassword!');
    await page.click('button[type="submit"]');
    
    await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
  });

  test('2. Checkboxes: вибір першого чекбоксу', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/checkboxes');
    
    const firstCheckbox = page.locator('input[type="checkbox"]').first();
    await firstCheckbox.check();
    
    await expect(firstCheckbox).toBeChecked();
  });

  test('3. Dropdown: вибір елемента зі списку', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dropdown');
    
    await page.locator('#dropdown').selectOption('1');
    
    await expect(page.locator('#dropdown')).toHaveValue('1');
  });

  test('4. Add/Remove Elements: поява кнопки Delete', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/add_remove_elements/');
    
    await page.click('button[onclick="addElement()"]');
    
    await expect(page.locator('.added-manually')).toBeVisible();
  });

  test('5. Hovers: поява тексту при наведенні', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/hovers');
    
    await page.locator('.figure').first().hover();
    
    await expect(page.locator('.figcaption h5').first()).toHaveText('name: user1');
  });

});