import type { Page } from "@playwright/test";
import { CartPage } from "../pages/cart-page";
import { ProductDetailPage } from "../pages/product-detail-page";
import { SiteHeader } from "../pages/site-header";

export async function addProductToCart(page: Page, productSlug: string): Promise<void> {
  const product = new ProductDetailPage(page);
  await product.goto(productSlug);
  await product.addToCart();
}

export async function openCart(page: Page): Promise<void> {
  await new SiteHeader(page).openCart();
}

export async function removeFromCart(page: Page, productName: string): Promise<void> {
  await new CartPage(page).removeLine(productName);
}

export async function updateCartQuantity(page: Page, productName: string, quantity: number): Promise<void> {
  await new CartPage(page).setQuantityAndUpdate(productName, quantity);
}
