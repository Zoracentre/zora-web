# ZORA — Tanzania Marketplace Frontend

**Motto:** Everyday essentials. Delivered with trust.

## Run

```bash
cd zora
python3 -m http.server 8080
```

Open http://localhost:8080/

## Roles

| Role | Entry |
|------|--------|
| Customer shop | `index.html` |
| Seller hub | `seller/index.html` (also **Become a Seller** in top nav) |
| Bodaboda / rider | `rider/index.html` (also **Bodaboda** in top nav) |
| Admin | `admin/index.html` |

## Demo OTP

Always `123456`

| Role | Phone |
|------|--------|
| Customer | 0712000001 |
| Seller | 0713000001 |
| Rider | 0714000001 |

## UX notes (this build)

- **Logo:** `shared/img/logo-final.png` used in nav, splash, account, dashboards, footer.
- **Partner entry:** Become a Seller + Bodaboda in top nav (desktop) and mobile partner row; also Account menu.
- **Shop navigation:** Categories and search filter **in place** on the shop page (no full page swap that loses filters).
- **Product detail:** Opens in a **modal** so you stay on the shop context.
- **Cart:** Bag icon opens a drawer; desktop also shows a sticky **cart summary** beside the grid. Add-to-cart on every product card.
- **Sellers:** Free join, % commission only. **Riders:** monthly payout; COD return/deposit tracked in admin.

Reset: Account → Reset demo data, or clear `localStorage` keys `zora` and `zsess`.
