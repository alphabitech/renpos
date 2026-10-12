# Bills and payments

## Print the bill

**Bill** on the order screen prints the check on the POS Profile's receipt printer. Print it as many times as needed; nothing is charged yet. The table shows **Bill** on the floor plan until the order is paid (or more items are sent).

## Take the payment

**Pay** opens the payment screen. To charge you need a role with **Charge orders**, the ERPNext cashier roles, a POS Profile that lists you, and your **cash register open** ([Cash register](help:cash-register)).

1. **Tip**: the suggested percentages of the POS Profile, **Custom**, or **No tip**. Tips go to the tips account of the POS Profile.
2. **Split**: with several guests, **Split evenly** divides the total, and each guest pays their part with their own method (*Guest 1 pays $25 with Cash*). **More guests / Fewer guests** changes how many. To split by items instead, use **Divide** on the order screen first.
3. **Loyalty**: if the customer is in an ERPNext loyalty program, the screen shows their points; use some or all of them. The bill earns new points.
4. **Payment method**: Cash, Card… For cash, **Exact** or type what the guest gives and the screen shows the **Change**. Only cash can be more than the total.
5. **Charge**. With a card reader, the POS waits for the card on the reader ([Card payments](help:card-payments)).

When it is paid the POS Invoice is created, the receipt prints (if set) and the cash drawer opens for cash. The order closes and the table frees up.

## If something goes wrong

- *Your cash register is closed*: open it from the payment screen or the register button.
- *Your user can't take payments*: your role or your ERPNext roles don't allow charging; ask a manager (see [Staff and roles](help:staff-and-roles#4-charging)).
- *The card payment was not completed*: the card was declined or cancelled; **Try again** or pick another method.
- **Start over** clears what was entered on the payment screen.
