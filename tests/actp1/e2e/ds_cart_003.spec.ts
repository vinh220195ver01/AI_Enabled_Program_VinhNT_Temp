import { test, expect } from "@playwright/test";
import { addProductToCart, openCart, removeFromCart } from "../actions/cart";
import { products } from "../data/catalog";
import { CartPage } from "../pages/cart-page";

// Derived story (derived-from-exploration, see manual-test-cases/actp1/derived-stories.md)
test.describe("DS-CART-003 - Remove the only item", () => {
  test("Remove the only item", async ({ page }) => {
    const product = products.boldStatementGraphicTee;
    // Step: Add the product, open the cart
    await addProductToCart(page, product.slug);
    await openCart(page);
    // Step: Click the remove link on the line
    await removeFromCart(page, product.name);

    const cart = new CartPage(page);
    // Expected: The cart shows the empty message and a Return to shop link
    await expect(cart.emptyMessage).toBeVisible();
    await expect(cart.returnToShopLink).toBeVisible();
  });
});
