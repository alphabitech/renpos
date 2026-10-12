# Staff and roles

Who may use the POS, where, and what they may do, is set per restaurant with **Ren Staff** records and **Ren Roles**. Changes reach open screens right away; nobody needs to log out.

{{svg:staff-access}}

## 1. Give the user the restaurant role

In ERPNext (**User**), give each person the role **Restaurant User**. People with **Restaurant Manager** or **System Manager** can do everything in every restaurant and don't need anything else.

## 2. Add them to the restaurant (Ren Staff)

**Restaurant workspace → Staff → New**. One record per person and restaurant:

- **User** and **Restaurant**.
- **Role**: what they may do there (below). Empty: the default role of **Ren Settings**; someone who is only given production centers gets the **Kitchen** role.
- **Default restaurant**: where the POS opens when the person works at several. The first restaurant someone is added to is their default. They switch with **Work at** in the staff menu of the POS.
- **Enabled**: turn off instead of deleting when someone stops working there.
- **Access**: what they work:
  - a **Floor** gives its rooms and tables,
  - a **Room** gives its tables,
  - a **Table** gives just that table,
  - a **Station** (production center) gives its screen. Stations are always given one by one: a floor doesn't give its kitchen.

> Someone who works several branches has one Ren Staff record per restaurant, each with its own role and access.

## 3. Roles

A **Ren Role** is a set of permissions. Ren POS creates these to start with; edit them or add your own.

| Role | Meant for |
|---|---|
| **Server** | Takes orders on their tables and charges them. Discounts, voids and price changes need a manager's PIN. |
| **Bartender** | Any tab of their area, charges, small discounts (10 %). |
| **Host** | Reservations, waitlist and seating. Doesn't charge. |
| **Cashier** | Charges any order and runs the register. |
| **Driver** | Takes delivery orders out; listed as a driver on the dispatch screen. |
| **Kitchen** | Works the screens of their production centers. No tables, no charging. |
| **Manager** | Everything, and approves other people's actions with their PIN. |

Every permission is explained in [Role permissions](help:permissions). Two of them change what the access means:

- **Every table of the restaurant**: the person works every table when no floor, room or table is assigned to them. If some are assigned, only those.
- **Every production center**: every station's screen, without assigning them one by one.

## 4. Charging

A role with **Charge orders** is not enough on its own, because ERPNext also checks who may create POS invoices. The person also needs:

- the ERPNext roles **Accounts User** and **Sales Manager**, and
- to be listed in **Applicable for Users** of a POS Profile of the restaurant (see [POS Profile and charging](help:pos-profile)).

The Ren Staff form shows an orange warning when something is missing. A System Manager can fix it with **Let them charge**.

## 5. PINs, shared terminals and clock in

From the staff menu of the POS (the person icon at the top right), each person can:

- **Set my PIN** (4 to 8 digits). A manager's PIN approves actions their role allows: see [Approvals](help:manager-tasks).
- **Clock in / Clock out**. With **Staff must clock in to take orders** (Ren Settings), orders can't be taken before clocking in.
- **My access**: what they may do and where.
- **Switch user**: hands the device to someone else.

**Shared terminals**: a manager opens the staff menu on the device and picks **Register this terminal**. With **PIN login on registered terminals** turned on in Ren Settings, staff then switch users on that device with their PIN instead of a password.
