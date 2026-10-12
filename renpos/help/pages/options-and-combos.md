# Options, combos and sizes

Three different things are often called "modifiers". Ren POS keeps them apart, so prices, stock and kitchen tickets come out right:

{{svg:options}}

| What changes | How | Example |
|---|---|---|
| **What the product is** (its price, stock or recipe) | **Sizes**: ERPNext item variants | Fries Small / Large, Soda S / M / L |
| **What it is made of** | **Components**: other items, *Included* or *Optional* | NO Tomato, Cheese ×2, Onion rings instead of fries |
| **How to make it** (no stock effect) | **Instructions**: an option without an item | Medium rare, No salt, No ice |

Options are set on the item: in the [item editor](help:menus-and-items) of the Menu Manager (*Options & combo*), or in the Desk on the Item's **Restaurant** tab.

## Sections

Options are grouped in sections, each with its rules:

- **Choose at least / At most**: *Cooking point* requires exactly 1; *Sauces* allows up to 3; 0 means optional or no limit.
- **Free choices**: the first N extras are free (the cheapest ones), for example 2 free sauces.
- **Ingredient modes**: each chosen option also offers **Light / Extra / On the side**. The modes are defined per restaurant in **Modifier Mode**, with how they print (*EXTRA Cheese*), what they charge and how much of the ingredient they use.
- **By size** (price changes with the size): see Sizes below.
- **Shared option list**: a section can use an **Option List** (Cooking point, Sauces, Choose a drink) that many items share; change it once for all of them.

Options without a section go in **Ingredients**.

## Each option

- **Item** (a component) or just a **text** (an instruction).
- **Included** (comes with it; the waiter can remove it or ask for more) or **Optional** (can be added or chosen).
- **Extra price**, and **Price if removed** for included parts that lower the price when taken out.
- **Up to**: how many of it (Cheese up to ×3).
- **Portion**: how much of the ingredient one unit uses (30 g), for [recipes](help:recipes).
- **Checked by default** and **Unavailable** (temporarily 86 just this option).

## Combos

A combo is an item whose sections are its parts: *Burger* (included), *Side* (choose 1: Fries, Salad, Onion rings +1.50), *Drink* (choose 1).

- A part that is itself a menu item brings its own options one level down: the combo's burger still asks its cooking point and lets the guest drop the tomato.
- A part with sizes asks for its size; the default (or cheapest) size is included and bigger ones charge the difference.
- **Send components to their stations**: the burger goes to the grill and the drink to the bar, each with its own status. The order line stays one (one price, one invoice line).
- **Price from what is chosen** (build your own): the price is the sum of the options chosen; the item's own price is not used. Bowls, salads, pizzas by toppings.

## Sizes

Give the item **Sizes** in the item editor (or make it an ERPNext template with variants). The POS shows the item once ("from $3.49"); the waiter picks the size and the line becomes that variant ("Fries Large").

- Sizes use the options of the item unless a size has its own.
- **Prices change with the size**: a section marked *By size* multiplies its prices by each size's **Option price factor**. Pizza toppings at $2 on a Small (factor 1) cost $3 on a Large (1.5).
- Putting the item on a menu covers all its sizes; 86 on the item blocks all of them.

## What the waiter sees

Tapping an item with options opens a dialog with its sections, what is required (*Required · choose 1*), what is free, and the price as it changes. Included parts can be set to **Removed**, **Less**, **Normal** or **More**. The kitchen ticket prints the choices the same way the order line shows them.
