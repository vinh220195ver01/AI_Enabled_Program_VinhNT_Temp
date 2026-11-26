# Page: Cart

- **URL:** <https://actp1.csc.edu.vn/cart/>
- **Purpose:** WooCommerce cart: line items with remove / quantity / subtotal, coupon box, Update cart, cart totals, Proceed to checkout.
- **Last verified:** 2026-11-26

## Key elements

| Element | Playwright locator | XPath (fallback) | Notes |
|---|---|---|---|
| Page heading | `getByRole('heading', { name: 'Cart', level: 1 })` | `//h1` | |
| Line item name link | `getByRole('row').filter({ hasText: '<Product Name>' }).getByRole('link', { name: '<Product Name>', exact: true })` | `//td[contains(@class,'product-name')]/a` | Row scoped by product name (verified: 1 match with one item) |
| Remove link | `getByRole('link', { name: 'Remove <Product Name> from cart' })` | `//a[contains(@class,'remove')]` | Text is `×`; accessible name carries the product |
| Line price | `<row>.getByRole('cell').nth(3)` | `//td[contains(@class,'product-price')]` | Sale items render original (`<del>`) and current (`<ins>`); accessible text `Original price was: $18.00. Current price is: $15.00.` |
| Quantity input | `getByRole('spinbutton', { name: 'Product quantity' })` | `//input[contains(@class,'qty')]` | Defaults to 1 |
| Line subtotal | `<row>.getByRole('cell').last()` | `//td[contains(@class,'product-subtotal')]` | |
| Coupon input | `getByRole('textbox', { name: 'Coupon:' })` | `//input[@name='coupon_code']` | Placeholder `Coupon code` |
| Apply coupon | `getByRole('button', { name: 'Apply coupon' })` | `//button[@name='apply_coupon']` | |
| Update cart | `getByRole('button', { name: 'Update cart' })` | `//button[@name='update_cart']` | Disabled until the quantity changes |
| Cart totals Subtotal | `getByRole('rowheader', { name: 'Subtotal' })` + sibling cell | `//tr[contains(@class,'cart-subtotal')]//td` | |
| Cart totals Total | `getByRole('rowheader', { name: 'Total' })` + sibling cell | `//tr[contains(@class,'order-total')]//td` | |
| Proceed to checkout | `getByRole('link', { name: 'Proceed to checkout' })` | `//a[contains(@class,'checkout-button')]` | Goes to `/checkout/` |
| Empty-cart message | `getByText('Your cart is currently empty.')` | `//p[contains(@class,'cart-empty')]` | Followed by a `Return to shop` link to `/shop/` |

All XPaths above were verified to match exactly one element with one item in the cart.

## Notable states

- Header cart link (`Cart <count>`, href `/cart/`) is on every page; the count updates after Add to cart. The XPath `//header//a[contains(@href,'/cart/')]` matches 2 elements (responsive duplicates), so scope by role/name.
- Cart persists across navigation within the same browser session.
- After Add to cart on a product page a notice appears: `“<Name>” has been added to your cart. View cart` followed by stray raw markup `<br> <li></div>` (**AUT defect**, cosmetic; do not adopt as expected).
- **Observed AUT defect (2026-11-26, one session):** changing the quantity and clicking Update cart, and clicking the Remove link, both showed the alert `Sorry, we are currently experiencing technical difficulties with our cart system. Please try again later.` while the old row stayed on screen; after a reload the removed item was gone. **Not reproduced by Playwright specs** (DS-CART-003 remove and DS-CART-004 quantity update both passed on the same day), so it is intermittent or specific to that manual session; treat as unconfirmed, not as expected behaviour.

## Stale / unverified

Quantity update result (whether the new quantity persists after reload) was not confirmed. Checkout and coupon behaviour not explored.
