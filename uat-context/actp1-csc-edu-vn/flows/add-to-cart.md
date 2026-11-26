# Flow: Add to cart and manage the cart

- **Last verified:** 2026-11-26
- **Auth:** none (guest cart)

1. Open a product page, e.g. <https://actp1.csc.edu.vn/shop/bold-statement-graphic-tee/> ([product-detail.md](../pages/product-detail.md)).
2. Click **Add to cart**. The page stays on the product; a notice `“<Name>” has been added to your cart.` appears and the header cart count increases.
3. Open the cart via the header **Cart** link ([cart.md](../pages/cart.md)). The item row shows the current price, quantity 1 and subtotal equal to the price; Total equals Subtotal.
4. Optional: change quantity + **Update cart**, or click the line's **×** remove link. Removing the last item should show `Your cart is currently empty.` with a `Return to shop` link.

Known issues on steps 2 and 4: see "Notable states" in [cart.md](../pages/cart.md).
