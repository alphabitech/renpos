// Ren POS: a Help button on the forms of the restaurant setup, opening its guide (ren-help page).
(function () {
	const GUIDES = {
		"Ren Restaurant": "restaurant",
		"Ren Staff": "staff-and-roles",
		"Ren Role": "permissions",
		"Ren Settings": "staff-and-roles",
		"POS Profile": "pos-profile",
		"Ren Floor": "floor-plan",
		"Ren Room": "floor-plan",
		"Ren Table": "floor-plan",
		"Ren Station": "stations",
		"Ren Order Status": "order-statuses",
		"Ren Menu": "menus-and-items",
		"Ren Menu Tag": "menus-and-items",
		"Ren Option List": "options-and-combos",
		"Ren Modifier Mode": "options-and-combos",
		"Ren Printer": "printers",
		"Ren Print Job": "printers",
		"Ren Card Payment": "card-payments",
		"Ren Reservation Settings": "reservations-setup",
		"Ren Booking": "host-stand",
		"Ren Void Reason": "manager-tasks",
		"Ren Void Log": "manager-tasks",
		"Ren Order": "taking-orders",
	};

	$(document).on("form-refresh", (e, frm) => {
		const guide = frm && GUIDES[frm.doctype];
		if (!guide || frm.__ren_help) return;
		frm.__ren_help = true;
		frm.page.add_action_icon("es-line-question", () => frappe.set_route("ren-help", guide), "", __("Help"));
	});
})();
