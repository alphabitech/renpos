# Printers

Ren POS prints straight to thermal printers on your network: kitchen tickets at each production center, and bills, receipts and the cash drawer at the register.

## Add a printer

**Restaurant workspace → Printers → New**:

- **Printer Name**: Kitchen, Bar, Front register…
- **Connection**: *Network (ESC/POS)*: Epson TM, Star in ESC/POS mode and most 80 mm printers.
- **IP Address / Host** and **Port** (usually 9100). The ERPNext server must be able to reach the printer: same network, or a VPN when the server is in the cloud.
- **Paper Width** (80 or 58 mm), **Characters per Line** (empty: 48 for 80 mm, 32 for 58 mm), **Cut Paper**, **Copies**.
- **Beep on Kitchen Tickets**: the printer beeps when a ticket arrives (kitchens are loud).

Save and use **Print test page** at the top of the form to check it.

## Where each thing prints

| What | Printer | Set in |
|---|---|---|
| Kitchen tickets, voids of sent items | the production center's printer | the station's **Kitchen Ticket Printer** |
| Bill (check before paying) | the receipt printer | POS Profile → Restaurant tab → **Receipt Printer** |
| Receipt after paying, cash drawer | the receipt printer | POS Profile → Restaurant tab |

On the POS Profile you also choose whether to **Print Kitchen Tickets on Send**, **Print Receipt After Payment** and **Open Cash Drawer on Cash Payments**. The drawer is opened through the receipt printer (the usual RJ11 cable).

The **Bill** and receipt buttons of the POS need a receipt printer. Without printers you can still print any invoice from the Desk with ERPNext's print view.

## When printing fails

If a printer is off, out of paper or unreachable, the person who printed gets a message with **Try again**. Every job is kept in **Print Jobs** with its status and error, so you can see what didn't print. See [Troubleshooting](help:troubleshooting).
