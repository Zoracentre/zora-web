# ZORA — QA smoke test checklist

## Customer
- [ ] Open the storefront without signing in; search and filter products.
- [ ] Open a product, change quantity, add to cart, and check cart totals.
- [ ] Sign in with `0712000001` / OTP `123456`.
- [ ] Place one digital order and one COD order; verify order history and order detail.
- [ ] Register a new customer with a unique phone number and verify the OTP flow.
- [ ] Check the layout at 360px, 390px, 768px and desktop widths.

## Seller
- [ ] Sign in with `0713000001` / OTP `123456`.
- [ ] Add a product, edit its price/stock, and verify it appears in the seller catalogue.
- [ ] Accept a placed order and mark it packed; note the pickup PIN.
- [ ] Check wallet pending vs available balances and submit a withdrawal.
- [ ] Register a new seller; confirm the pending-review gate.

## Rider
- [ ] Sign in with `0714000001` / OTP `123456` (Dar es Salaam).
- [ ] Accept a packed order in the same region.
- [ ] Verify pickup with the seller PIN, then confirm delivery with the customer OTP.
- [ ] On a COD order, submit a cash return/deposit settlement and inspect wallet cash outstanding.
- [ ] Confirm the Arusha rider cannot see Dar es Salaam dispatch jobs.

## Admin
- [ ] Sign in with `admin@zora.co.tz` / `admin123`.
- [ ] Approve or reject pending seller and rider applications.
- [ ] Review COD settlement requests and confirm a ZORA deposit.
- [ ] Run a rider monthly payout and inspect the updated balances.
- [ ] Resolve a dispute, adjust fee rules, and export a CSV report.

## Reset between test runs
Delete `zora` and `zsess` from browser localStorage and reload.
