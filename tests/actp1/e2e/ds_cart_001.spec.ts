import { test, expect } from "@playwright/test";
import { addProductToCart } from "../actions/cart";
import { products } from "../data/catalog";
import { ProductDetailPage } from "../pages/product-detail-page";
import { SiteHeader } from "../pages/site-header";

// Derived story (derived-from-exploration, see manual-test-cases/actp1/derived-stories.md)
test.describe("DS-CART-001 - Add a product from its product page", () => {
  test("Add a product from its product page", async ({ page }) => {
    const product = products.boldStatementGraphicTee;
    // Step: Open the product page and click Add to cart
    await addProductToCart(page, product.slug);

    // Expected: A notice says the product has been added to the cart
    await expect(new ProductDetailPage(page).addedToCartNotice).toContainText(`“${product.name}” has been added to your cart`);
    // Expected: The header cart count becomes 1
    await expect.poll(() => new SiteHeader(page).cartCount()).toBe(1);
  });
});
