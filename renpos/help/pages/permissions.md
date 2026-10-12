# Role permissions

What each permission of a **Ren Role** allows. Anything a role doesn't allow can still be done once with a manager's PIN ([Approvals](help:manager-tasks)). People with the ERPNext roles **Restaurant Manager** or **System Manager** have every permission.

## Tables and orders

| Permission | Allows |
|---|---|
| Every table of the restaurant | Work every table when no floor, room or table is assigned to the person. If some are, only those. |
| See other people's orders | See orders opened by someone else on the tables they work. |
| Work on other people's orders | Add items, send, split or charge orders someone else opened (with the *Own tables* policy). |
| Transfer orders to another table | **Transfer**. |
| Split orders | **Divide**. |

## Prices and discounts

| Permission | Allows |
|---|---|
| Max Discount % | Discounts up to this percentage; above it, a manager's PIN. 100 = any discount. |
| Change prices | Change the rate of a line. |
| Void items sent to the kitchen | Void lines already sent. |
| Void whole orders | Void an order with sent items. |

## Payments and cash

| Permission | Allows |
|---|---|
| Charge orders | Take payments. Also needs the ERPNext roles *Accounts User* and *Sales Manager* and a POS Profile that lists the person. |
| Open and close the cash register | Open and close their register shift. |
| Open the cash drawer (no sale) | **Open drawer** without a payment. |
| Reprint tickets and receipts | Print bills and receipts again. |

## Operations

| Permission | Allows |
|---|---|
| Mark items sold out (86) | The **86** button. |
| Manage reservations and waitlist | The host stand. |
| Delivers orders (driver) | Being listed as a driver on dispatch screens. |
| Every production center | Every station's screen without assigning them one by one. |
| Edit the floor plan | The pencil on the floor plan: rooms, tables, stations. |
| Edit menus | The Menu Manager and the item editor. |

## Approvals

| Permission | Allows |
|---|---|
| Approve with PIN | Their PIN approves, for anyone at the terminal, the actions their own role allows. |

## Things that are not role permissions

- **Which tables and stations** someone works: their access in [Ren Staff](help:staff-and-roles).
- **Taking phone orders** (the Delivery button): anyone who works some table at a branch that delivers.
- **Charging** also depends on ERPNext ([POS Profile and charging](help:pos-profile#who-can-charge)).
