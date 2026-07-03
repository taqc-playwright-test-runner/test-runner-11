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

  test('Increasing item quantity on the cart page updates counter and Total', async () => {
    test.skip(
      true,
      'TODO: on /coffee/cart, click the "+" control for one item, then assert ' +
        'header cart counter and Total reflect the new quantity/sum',
    );
  });

  test('Empty cart shows no items on a fresh session', async () => {
    test.skip(
      true,
      'TODO: navigate straight to /coffee/cart without adding anything, assert ' +
        'item list locator.toHaveCount(0) (or the list container is hidden)',
    );
  });

  test('Payment modal shows Name, Email and Submit', async () => {
    test.skip(
      true,
      'TODO: click the Total/Pay button, assert the payment modal is visible, ' +
        'then use expect.soft for the Name field, Email field and Submit button',
    );
  });

  test.describe('Optional', () => {
    test('Promo dialog after a 3rd drink is dismissed with No', async () => {
      test.skip(
        true,
        'TODO (bonus): add 3 drinks so the promo dialog appears, click "No", ' +
          'then assert the scenario completes (e.g. cart still has 3 items)',
      );
    });

    test('Completed payment form shows a success message', async () => {
      test.skip(
        true,
        'TODO (bonus): open the payment modal, fill Name and Email, click Submit, ' +
          'assert a success message/state appears',
      );
    });

    test('Skipped on a specific browser with a documented reason', async ({ browserName }) => {
      test.skip(
        browserName === 'webkit',
        'webkit project is disabled in playwright.config.ts for this assignment',
      );
      test.skip(true, 'TODO (bonus): implement the real assertions for this scenario');
    });

    test('Annotated with a tracking issue', async () => {
      const issueUrl = 'https://example.com/issues/123';
      test.info().annotations.push({ type: 'issue', description: issueUrl });
      test.skip(true, 'TODO (bonus): implement the real assertions for this scenario');
    });
  });

});
