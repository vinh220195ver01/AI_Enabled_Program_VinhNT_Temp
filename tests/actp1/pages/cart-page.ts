import type { Locator, Page } from "@playwright/test";

// Locators recorded in uat-context/actp1-csc-edu-vn/pages/cart.md
export class CartPage {
  static readonly url = "https://actp1.csc.edu.vn/cart/";

  constructor(private readonly page: Page) {}

  get heading(): Locator {
    return this.page.getByRole("heading", { name: "Cart", level: 1 });
  }

  get emptyMessage(): Locator {
    return this.page.getByText("Your cart is currently empty.");
  }

  get returnToShopLink(): Locator {
    return this.page.getByRole("link", { name: "Return to shop" });
  }

  get updateCartButton(): Locator {
    return this.page.getByRole("button", { name: "Update cart" });
  }

  get subtotalValue(): Locator {
    return this.page.locator("tr.cart-subtotal td");
  }

  get totalValue(): Locator {
    return this.page.locator("tr.order-total td");
  }

  async goto() {
    await this.page.goto(CartPage.url);
  }

  lineFor(productName: string): Locator {
    return this.page.getByRole("row").filter({ has: this.page.getByRole("link", { name: productName, exact: true }) });
  }

  removeLinkFor(productName: string): Locator {
    return this.page.getByRole("link", { name: `Remove ${productName} from cart` });
  }

  quantityInputFor(productName: string): Locator {
    return this.lineFor(productName).getByRole("spinbutton", { name: "Product quantity" });
  }

  lineSubtotalFor(productName: string): Locator {
    return this.lineFor(productName).locator("td.product-subtotal");
  }

  async unitPriceFor(productName: string): Promise<string> {
    return this.lineFor(productName)
      .locator("td.product-price")
      .evaluate((el) => (el.querySelector("ins .amount") ?? el.querySelector(".amount"))?.textContent?.trim() ?? "");
  }

  async quantityFor(productName: string): Promise<number> {
    return Number(await this.quantityInputFor(productName).inputValue());
  }

  async removeLine(productName: string) {
    await this.removeLinkFor(productName).click();
  }

  async setQuantityAndUpdate(productName: string, quantity: number) {
    await this.quantityInputFor(productName).fill(String(quantity));
    await this.updateCartButton.click();
  }
}
