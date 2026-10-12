// Ren Table: a manager can replace the table's QR code (the printed one stops working).
frappe.ui.form.on("Ren Table", {
	refresh(frm) {
		if (frm.is_new() || !frappe.user.has_role(["Restaurant Manager", "System Manager"])) return;
		frm.add_custom_button(__("New QR code"), () =>
			frappe.confirm(__("The QR code printed for this table will stop working. Continue?"), () =>
				frappe.xcall("renpos.api.online.new_table_code", { table: frm.doc.name }).then(() => {
					frm.reload_doc();
					frappe.show_alert({ message: __("New QR code: print it from Table QR Codes"), indicator: "green" });
				})
			)
		);
	},
});
