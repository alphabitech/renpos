import frappe


def execute():
	"""Ren Booking shows the table's name in its list (Table Name, fetched from the table):
	fill it on the existing bookings."""
	frappe.reload_doc("ren_pos", "doctype", "ren_booking")
	frappe.db.sql("""UPDATE `tabRen Booking` b JOIN `tabRen Table` t ON t.name = b.`table`
		SET b.table_description = t.description""")
