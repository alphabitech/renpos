# Reservations setup

Reservations, the waitlist and seating are run from the [host stand](help:host-stand) on the POS. Their rules live in **Reservation Settings**, one record per restaurant (**Restaurant workspace → Reservation Settings**).

## Booking rules

- **Restaurant** and **Take Reservations**.
- **Largest Party**: bigger groups must be arranged by a manager (0 = no limit).
- **Minimum Notice** (minutes) and **Book Up To** (days ahead).

## Table times

- **Default Table Time**: how long a party keeps the table.
- **Table Time by Party Size**: different times by size (2 guests 75 min, 6 guests 120 min).

Table times decide when a table is free again, so the same table can be booked several times a night.

## Arrival

- **Late Arrival Grace**: after this, the reservation shows as late on the host stand.
- **No Show After**: reservations not seated this long after their time become *No Show* by themselves (0 = never).
- **Hold Table Before**: from this long before the reservation, its table shows as *Reserved* on the floor plan, so nobody seats walk-ins there.

## Slots and pacing

- **Slot Every**: the times offered (every 15 minutes…).
- **Max Guests per Slot**: how many guests may arrive at the same time, to pace the kitchen (0 = no limit).
- **Reservation Hours**: when reservations can start; empty accepts any time.

## Guest messages

- **Email Confirmation** and **Email Reminder** (with how many hours before), each with an Email Template.
- **Send SMS too**: uses the site's SMS Settings for confirmations, reminders and the waitlist.
- **Table Ready Message**: the text sent to someone on the waitlist when their table is ready.

## Online booking

- **Accept Online Reservations**: guests book on `/reserve` (the Desk has it under **Online Booking Page**). A table that fits the party is assigned automatically.
- **Largest Party Online** and **Note for Guests** (cancellation policy, parking).

## Who uses it

People whose role has **Manage reservations and waitlist** (Host, Server, Manager) see the reservations button on the floor plan. See [Host stand](help:host-stand).
