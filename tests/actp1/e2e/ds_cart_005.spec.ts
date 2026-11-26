import { test, expect } from "@playwright/test";
import { CartPage } from "../pages/cart-page";

// Derived story (derived-from-exploration, see manual-test-cases/actp1/derived-stories.md)
test.describe("DS-CART-005 - Open the cart with nothing added", () => {
  test("Open the cart with nothing added", async ({ page }) => {
    const cart = new CartPage(page);
    // Step: Open the cart in a fresh session
    await cart.goto();

    // Expected: The empty message is shown
    await expect(cart.emptyMessage).toBeVisible();
    // Step: Click Return to shop
    await cart.returnToShopLink.click();
    // Expected: The shop page opens
    await expect(page).toHaveURL(/\/shop\/?$/);
  });
});
