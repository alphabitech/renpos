# POS Profile and charging

The **POS Profile** is ERPNext's: it defines how an order is charged. Ren POS doesn't use it for access (that is [Ren Staff](help:staff-and-roles)); it uses it for prices, taxes and payments.

## Create the POS Profile

**Restaurant workspace → POS Profile → New** (or Selling → POS Profile):

- **Company**, **Customer** (fallback walk-in customer), **Warehouse**, **Selling Price List**, **Taxes and Charges**, **Write Off** account and cost center: as in any ERPNext POS Profile.
- **Restaurant**: the Ren Restaurant this profile belongs to.
- **Payment methods**: the modes of payment the cashier can use (Cash, Credit Card…). Mark one as default.
- **Applicable for Users**: the cashiers who charge with this profile. Mark the default profile for someone who is listed in several.
- **Update Stock**: on, if stock items should leave the warehouse when sold. Dishes with a recipe use their own rule, see [Recipes and stock](help:recipes).
- **Tax Inclusive**: prices already include tax.

A restaurant can have several POS Profiles, for example one per register or one for the bar. The restaurant's **POS Profile for orders** prices the orders of people who don't charge.

## The Restaurant tab

At the end of the POS Profile form:

### Tips

- **Tips Account**: a liability account (for example *Tips Payable*) where tips are recorded. Empty: tips are off.
- **Suggested Tips (%)**: the buttons on the payment screen, for example `18, 20, 22`.
- **Calculate Tip On**: the subtotal or the total with tax.

### Printing

- **Receipt Printer**: bills, receipts and the cash drawer. Kitchen tickets go to each production center's printer.
- **Print Kitchen Tickets on Send**.
- **Print Receipt After Payment**.
- **Open Cash Drawer on Cash Payments**.

See [Printers](help:printers).

## Who can charge

To charge, a person needs all of these:

1. A role with **Charge orders** ([Staff and roles](help:staff-and-roles)).
2. The ERPNext roles **Accounts User** and **Sales Manager**.
3. To be listed in **Applicable for Users** of a POS Profile of the restaurant.
4. Their **cash register open** for that profile ([Cash register](help:cash-register)).

The Ren Staff form warns when 2 or 3 is missing.
