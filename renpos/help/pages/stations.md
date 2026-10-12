# Production centers

A **production center** (Ren Station) is any place that prepares or hands out items: the kitchen, the grill, the bar, a coffee station, an expo or dispatch counter. Each one has its own screen and, optionally, its own ticket printer.

{{svg:station-flow}}

## Add one

On the POS, tap the **pencil**, then **+ Production center** in the right column. Open its settings from the same column. A production center belongs to a floor; that is only where it is listed, it can receive orders from any room unless you limit it.

## Settings

- **Description** and **Color**: how it shows in the production column and on its screen.
- **Item Group**: what it prepares. A group includes its subgroups. The burger goes to the station of *Food*, the soda to the one of *Drinks*.
- **Status Flow**: the statuses its items go through, in order. The first is how items arrive (normally *Sent*); each tap moves them to the next one; at the last one they leave the station. Examples:
  - Kitchen: *Sent → Processing → Completed*
  - Bar: *Sent → Completed*
  - Expo or dispatch: *Completed → Delivered*

  Statuses where the waiter can still edit the item (such as *Pending*) can't be part of a flow. See [Order statuses](help:order-statuses).
- **Group Items By Order**: on, one ticket per order with all its items (they move together); off, each item is its own card.
- **Only some rooms or tables**: the station only gets orders from those rooms or tables. For example a terrace bar.
- **Wait for the whole order**: for expo and dispatch. The order shows up as soon as it is sent, with the progress of every item, and its button only works when everything has reached this station. See [Dispatch and drivers](help:dispatch).
- **Kitchen Ticket Printer**: the items this station prepares print there when they are sent. See [Printers](help:printers).

## Stations share the status of each item

An item has one status, shared by every station that handles it. That is how stations chain: the kitchen takes the burger from *Sent* to *Completed*, and the expo, whose flow starts at *Completed*, picks it up from there.

Combos can split too: with **Send components to their stations** on the item, the burger of a combo goes to the kitchen and its drink to the bar, each with its own status. See [Options, combos and sizes](help:options-and-combos).

## Who sees a station

People see the screens of the stations assigned to them in [Ren Staff](help:staff-and-roles), or all of them if their role has **Every production center**. Managers see all of them.
