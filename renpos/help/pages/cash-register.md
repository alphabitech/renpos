# Cash register

Each cashier works a **register shift** on a POS Profile: it opens with the cash in the drawer and closes with a count of every payment method. Underneath they are ERPNext's **POS Opening Entry** and **POS Closing Entry**.

{{svg:register}}

## Open

Tap the **register** button (bank icon) at the top of the POS, or open it from the payment screen when it asks.

- **Opening float**: count the cash you start the shift with.
- Only one register per POS Profile can be open at a time. If someone else has it open, the panel says so; a manager can count and close their shift there and then open their own. A restaurant with several registers uses one POS Profile per register.

## During the shift

The panel shows the live shift report (X report): sales, taxes, tips, voids and the totals per method. **Open drawer** opens the cash drawer without a sale (role permission *Open the cash drawer*).

## Close

**Close register**:

1. For each method, enter what you actually have (**Counted**). The panel shows what was **Expected** and the **Difference**.
2. Confirm. The shift becomes a POS Closing Entry and the invoices of the shift are consolidated by ERPNext.
3. If the POS Profile updates stock, the ingredients of the shift's dishes leave stock now ([Recipes and stock](help:recipes)).

A shift left open from a previous day blocks new payments until it is closed: the panel and the payment screen say so.

Past openings and closings are in **Register Openings** and **Register Closings** in the Restaurant workspace.
