import { test, expect} from '@playwright/test';

// App under test: Coffee Cart — https://seleniumbase.io/coffee/
// Routes: menu — /coffee/, cart — /coffee/cart
//
// This file is a structural skeleton only. Test bodies are intentionally
// left as test.skip(true, 'TODO: ...') placeholders — no locators or
// expect() assertions are implemented yet. Replace each TODO with the
// real steps/assertions described in the comment.

test.describe('Coffee Cart', () => {

  const parsePrice = (text: string) =>
    Number(text.replace(/[^0-9.]/g, '')); // вилучаємо всі символи, крім цифр і крапки
  const formatPrice = (n: number) =>
    `$${n.toFixed(2)}`; // форматируємо ціну з двома десятковими місцями

  test.beforeEach(async ({ page }) => {
    await page.goto('https://seleniumbase.io/coffee/');
  });
test('Smoke: menu loads with drinks list and Total button @smoke', async ({page}) => {
    const drinksList = page.locator('li').filter({
      has: page.locator('.cup-body')
    });
  
    const checkoutButton = page.locator('[data-test="checkout"]');
  
    await expect(drinksList.first()).toBeVisible();
    await expect(drinksList).toHaveCount(9);
    await expect(checkoutButton).toBeVisible();
    await expect(checkoutButton).toContainText('Total: $0.00');
  });
  

  test('Adding two different drinks updates the header cart counter and Total', async ({page}) => {
  const checkoutButton = page.locator('[data-test="checkout"]');

  const menuItem = (name: string) =>
    page.locator('li').filter({
      has: page.locator(`.cup-body[aria-label="${name}"]`)
    });

  const cup = (name: string) =>
    menuItem(name).locator('.cup-body');

  const getPrice = async (name: string) => {
    const priceText = await menuItem(name).locator('small').innerText();
    return parsePrice(priceText);
  };

  const espressoPrice = await getPrice('Espresso');
  const americanoPrice = await getPrice('Americano');

  const expectedTotal = formatPrice(espressoPrice + americanoPrice);

  await cup('Espresso').click();
  await cup('Americano').click();

  await expect(checkoutButton).toContainText(expectedTotal);
  await expect(page.getByLabel('Cart page'))
    .toContainText('cart (2)');
});

    test('Cart page lists exactly the added items', async ({page}) => {
      const espressoCup = page.locator('.cup-body[aria-label="Espresso"]');
      const americanoCup = page.locator('.cup-body[aria-label="Americano"]');
      const Mocha = page.locator('.cup-body[aria-label="Mocha"]');
      const cartLink = page.getByRole('link', { name: /cart/i });

      
      await espressoCup.click();
      await americanoCup.click();
      await Mocha.click();
      await cartLink.click();

      const cartItems = page.locator('li.list-header ~ li');
      await expect(cartItems).toHaveCount(3);
    });

  test('Increasing item quantity on the cart page updates counter and Total', async ({page}) => {
    const FlatWhite = page.locator('.cup-body[aria-label="Flat White"]');
    const EspressoConPanna = page.locator('.cup-body[aria-label="Espresso Con Panna"]');
    const cartLink = page.getByRole('link', { name: /cart/i });
    await FlatWhite.click();
    await EspressoConPanna.click();
    await cartLink.click();

    const table = page.locator('ul').filter({
      has: page.locator('li.list-header')
    });
    await table.getByRole('button', { name: 'Add one Flat White' }).click();

    const cartCounter = page.getByLabel('Cart page');
    await expect(cartCounter).toContainText('cart (3)');
  });

  test('Empty cart shows no items on a fresh session', async ({page}) => {
    await page.goto('https://seleniumbase.io/coffee/cart');
    

    await expect(page.locator('li.list-header')).toHaveCount(0);
    await expect(page.getByText("No coffee, go add some.")).toBeVisible();

  });

  test('Payment modal shows Name, Email and Submit', async ({ page }) => {
    await page.locator('.cup-body[aria-label="Espresso"]').click();
  
    await page.locator('[data-test="checkout"]').click();
  
    await expect(page.locator('.modal-content')).toBeVisible();
  
    await expect.soft(page.getByLabel('Name')).toBeVisible();
    await expect.soft(page.getByLabel('Email')).toBeVisible();
    await expect.soft(page.getByRole('button', { name: 'Submit' })).toBeVisible();
  });

  test.describe('Optional', () => {
    test('Promo dialog after a 3rd drink is dismissed with No', async ({page}) => {
      await page.locator('.cup-body[aria-label="Espresso"]').click();
      await page.locator('.cup-body[aria-label="Americano"]').click();
      await page.locator('.cup-body[aria-label="Mocha"]').click();
  
      await expect(page.locator('.promo')).toBeVisible();
  
      const skipButton = page.getByRole('button', {name: "Nah, I'll skip."});
  
      await expect(skipButton).toBeVisible();
  
      await skipButton.click();
  
      await expect(page.locator('.promo')).not.toBeVisible();
      await expect(page.getByLabel('Cart page')).toHaveText('cart (3)');
    });
    });

    test('Completed payment form shows a success message', async ({page}) => {
      await page.locator('.cup-body[aria-label="Espresso"]').click();
  await page.locator('[data-test="checkout"]').click();

  const nameField = page.getByLabel('Name');
  const emailField = page.getByLabel('Email');
  const submitButton = page.getByRole('button', { name: 'Submit' });

  await nameField.fill('John Doe');
  await emailField.fill('john.doe@example.com');
  await submitButton.click();

  await expect(
    page.getByText('Thanks for your purchase. Please check your email for payment.')
  ).toBeVisible();
    });
  

    test('Skipped on a specific browser with a documented reason', async ({ browserName, page }) => {
      test.skip(
        browserName === 'webkit',
        'webkit project is disabled in playwright.config.ts for this assignment',
      );
      const checkoutButton = page.locator('[data-test="checkout"]');
      await expect(checkoutButton).toContainText('Total: $0.00');

    });

    test('Annotated with a tracking issue', async ({page}) => {
      const issueUrl = 'https://example.com/issues/123';
      test.info().annotations.push({ type: 'issue', description: issueUrl });
      const checkoutButton = page.locator('[data-test="checkout"]');
      await expect(checkoutButton).toContainText('Total: $0.00');

    });
  });
  
