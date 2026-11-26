import { test, expect } from "@playwright/test";
import { addProductToCart, openCart } from "../actions/cart";
import { products } from "../data/catalog";
import { CartPage } from "../pages/cart-page";
import { ProductDetailPage } from "../pages/product-detail-page";

// Derived story (derived-from-exploration, see manual-test-cases/actp1/derived-stories.md)
test.describe("DS-CART-002 - Review the cart after adding", () => {
  test("Review the cart after adding", async ({ page }) => {
    const product = products.boldStatementGraphicTee;
    // Step: Open the product page, record its current price, click Add to cart
    await addProductToCart(page, product.slug);
    const productPagePrice = await new ProductDetailPage(page).currentPrice();
    await expect(new ProductDetailPage(page).addedToCartNotice).toBeVisible();
    // Step: Open the cart from the header
    await openCart(page);

    const cart = new CartPage(page);
    // Expected: The cart lists the product with the product-page price, quantity 1, subtotal equal to that price
    await expect(cart.lineFor(product.name)).toBeVisible();
    expect(await cart.unitPriceFor(product.name)).toBe(productPagePrice);
    expect(await cart.quantityFor(product.name)).toBe(1);
    await expect(cart.lineSubtotalFor(product.name)).toHaveText(productPagePrice);
    // Expected: Total equals Subtotal
    await expect(cart.totalValue).toHaveText(await cart.subtotalValue.innerText());
  });
});
