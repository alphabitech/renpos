# Approvals, voids and 86

## Approving with a PIN

When someone tries something their role doesn't allow (a bigger discount, a price change, voiding something already sent, working on someone else's table), the POS asks for a **manager's PIN** right there. The manager types it on the same device and the action goes through, once.

{{svg:approval}}

- Whoever approves needs a PIN (staff menu → **Set my PIN**) and a role with **Approve with PIN** that allows the action itself.
- Wrong PINs are limited: after several tries the POS waits before accepting more.
- Every approval is recorded in the **Audit Log** with who asked and who approved.

## Voids

Voiding lines or orders already sent to the kitchen needs a **reason** (Ren Void Reasons: Guest changed mind, Kitchen error, Wrong item… Reasons marked *Requires a note* ask for an explanation). The kitchen sees it on its screen and gets a VOID ticket if it prints. Every void is in the **Void Log**: what, how much, who, why, and who approved it.

Lines not sent yet are simply deleted; they never reached the kitchen.

## Sold out (86)

The **86** button on the order screen marks an item as sold out on every screen and on online ordering until it is **Available again**. A single option can be made unavailable from the item editor. Needs *Mark items sold out (86)*.

## Other manager tools

- **Staff**: add people, roles and access ([Staff and roles](help:staff-and-roles)). Changes reach open screens immediately.
- **Register this terminal** in the staff menu, for PIN login on shared devices.
- **Edit the floor plan** and the **Menu Manager** from the pencil on the POS.
- Reports in ERPNext: sales by item, POS Invoices, register closings, and the **Ingredient Usage Variance** report.
