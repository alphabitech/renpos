# Recipes and stock

Ren POS can take the ingredients of what you sell out of stock, using a recipe per dish.

## Two kinds of items

- **Kept in stock** (bottled drinks, desserts bought ready): a normal stock item. With **Update Stock** on the POS Profile, the sale takes it out of the warehouse, as ERPNext always does.
- **Made in the kitchen** (dishes, cocktails): not a stock item. Its **recipe** says what one portion uses, and the ingredients are taken out instead.

## The recipe

A recipe is an ERPNext **BOM** for one unit of the dish. Set it in the item editor (**Recipe**: add ingredients and their quantity per portion) or in the Desk (the Item's **Restaurant** tab → *Recipe (BOM)*; empty uses the item's default BOM). The editor shows the **cost per portion** from current costs.

- Options adjust it: *NO Tomato* takes the tomato out of that portion, *EXTRA Cheese* adds more, a chosen side adds its own recipe. The **Portion** of each option sets how much.
- A size without a recipe of its own uses the item's recipe.
- A combo without a recipe uses the recipes of its parts.

## When stock moves

Not on every sale. When the cashier **closes the register**, the ingredients of every paid order of the shift leave stock in one **Stock Entry** (Material Issue) from the POS Profile's warehouse. Only POS Profiles with **Update Stock** on do this. A closing never fails because of stock; a problem is logged, and a daily job retries the pending ones.

## Counting and variance

Count the real stock with **Stock Counts** (ERPNext Stock Reconciliation). The **Ingredient Usage Variance** report compares, per ingredient, what the recipes say was used with what really left the shelf between two counts: shrinkage, waste and portioning show up there.
