# Troubleshooting

## "Restaurant setup required" when opening the POS

The person doesn't work at any active restaurant, or the restaurant has no POS Profile. Check their **Ren Staff** record (enabled, restaurant active) and that the restaurant has a POS Profile ([Setup checklist](help:setup-checklist)).

## Someone doesn't see a table, room or floor

Their **Ren Staff** access doesn't include it. A floor gives its rooms and tables, a room its tables. With **Every table of the restaurant** in their role and nothing assigned, they see everything; assigning areas narrows it. **My access** in the staff menu shows what they have.

## Nothing reaches a kitchen screen

- The item's **Item Group** isn't one of the station's groups (or a parent of it).
- The station is limited to **some rooms or tables** and the order is from another one.
- The items weren't sent: lines marked *new* or *held* are still with the waiter.
- The first status of the station's flow isn't *Sent* (or the status the items are in).

## A person can't open a station

Stations are given one by one in **Ren Staff**, or by **Every production center** in the role.

## "Your user can't take payments"

They need all of: a role with **Charge orders**, the ERPNext roles **Accounts User** and **Sales Manager**, and to be listed in a POS Profile of the restaurant. The Ren Staff form shows what is missing and a System Manager can fix it with **Let them charge**.

## "Your cash register is closed" / "Register in use"

Open the register ([Cash register](help:cash-register)). Only one register per POS Profile can be open at a time; close the other person's shift (a manager can) or use another POS Profile.

## A ticket or receipt didn't print

- **Print Jobs** shows each job with its error.
- The printer must be on, have paper, and be reachable from the ERPNext server at its IP and port (9100). Try **Print test page** on the printer.
- Check the station's **Kitchen Ticket Printer** and the POS Profile's **Receipt Printer**.

## The Delivery button doesn't show

The person needs to work some table at a branch with **Take delivery orders** on. Kitchen staff and drivers don't take orders.

## A guest can't order online

Online or table ordering is off in the restaurant, the item isn't on the menu in force, or it is sold out (86). Delivery: the ZIP code isn't in any active zone, or the order is below the zone's minimum.

## Changes don't show on a screen

Setup changes reach open screens within a second. If a device lost its connection for a while, reload the page.
