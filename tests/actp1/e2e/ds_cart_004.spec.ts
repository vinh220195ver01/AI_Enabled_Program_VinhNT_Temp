import { test, expect } from "@playwright/test";
import { addProductToCart, openCart, updateCartQuantity } from "../actions/cart";
import { products } from "../data/catalog";
import { CartPage } from "../pages/cart-page";

const toCents = (price: string) => Math.round(Number(price.replace(/[^0-9.]/g, "")) * 100);

// Derived story (derived-from-exploration, see manual-test-cases/actp1/derived-stories.md)
test.describe("DS-CART-004 - Change quantity to 3 and update", () => {
  test("Change quantity to 3 and update", async ({ page }) => {
    const product = products.boldStatementGraphicTee;
    // Step: Add the product, open the cart, record the unit price
    await addProductToCart(page, product.slug);
    await openCart(page);
    const cart = new CartPage(page);
    const unit = toCents(await cart.unitPriceFor(product.name));
    // Step: Set quantity to 3 and click Update cart
    await updateCartQuantity(page, product.name, 3);

    // Expected: Quantity shows 3 and the line subtotal is 3 x unit price
    await expect(cart.quantityInputFor(product.name)).toHaveValue("3");
    await expect.poll(async () => toCents(await cart.lineSubtotalFor(product.name).innerText())).toBe(unit * 3);
    // Expected: Total matches the subtotal
    await expect(cart.totalValue).toHaveText(await cart.subtotalValue.innerText());
  });
});
