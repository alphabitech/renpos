# How Ren POS works

Ren POS is a restaurant point of sale that runs inside ERPNext. Waiters take orders on tables, the kitchen and the bar work them on their own screens, and every paid order becomes an ERPNext **POS Invoice**: sales, taxes, payments and stock land in your books with no extra step.

{{svg:overview}}

## The pieces

- **Restaurant** (Ren Restaurant): one branch. It holds the menu in force, the table policy, delivery and online ordering. If you have several branches, create one restaurant for each.
- **Floors, rooms and tables**: the floor plan you draw on the POS. Orders live on tables, including "virtual" tables such as *Delivery* or *Pickup* at the counter.
- **Production centers** (Ren Station): kitchen, grill, bar, expo, dispatch. Each one prepares some item groups and moves them through its own flow of statuses.
- **Staff** (Ren Staff): who works at each restaurant, with which **role** (Server, Cashier, Host, Kitchen, Manager…) and on which floors, rooms, tables and stations.
- **Menu**: the dishes and drinks are normal ERPNext **Items**. Options, combos, sizes and recipes are set on the Item, so ERPNext reports keep working.
- **POS Profile** (ERPNext): what charging uses: payment methods, price list, taxes, warehouse, and the cashiers who may charge with it.

## The life of an order

{{svg:order-lifecycle}}

1. A waiter taps a table, adds items and taps **Send**. Each item goes to the production center that prepares its item group, and its ticket prints there if the station has a printer.
2. The kitchen moves items through its flow (for example *Sent → Processing → Completed*). The waiter sees each line's status live.
3. When the guests are done the waiter prints the **Bill** and someone with charging rights takes the payment, with tip and split check if needed.
4. The payment creates the POS Invoice and the order is closed. When the cashier closes the register, the shift becomes a POS Closing Entry and the recipe ingredients leave stock.

## Where to start

- First time? Follow the [setup checklist](help:setup-checklist).
- Looking for a screen? See [Taking orders](help:taking-orders), [Kitchen screen](help:kitchen-screen) or [Host stand](help:host-stand).
- Every guide is also reachable from the **Help** button on Ren forms and from the staff menu of the POS.
