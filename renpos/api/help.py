# -*- coding: utf-8 -*-
# renpos/api/help.py
#
# The Ren POS guides (Desk page "ren-help"). They live with the app so they
# change with it:
#
#   renpos/help/index.json   sections and the order of their pages
#   renpos/help/pages/*.md   one guide per file; its first "# " line is the title
#   renpos/help/svg/*.svg    illustrations, placed with {{svg:name}} on a line
#                            of their own. They are inlined, so they follow the
#                            Desk theme (light / dark) through CSS classes.
#
# Links between guides: [text](help:slug) or [text](help:slug#heading).

import json
import os
import re

import frappe
from frappe.utils import md_to_html

HELP_DIR = frappe.get_app_path("renpos", "help")
SLUG = re.compile(r"^[a-z0-9-]+$")
SVG_TOKEN = re.compile(r"(?:<p>)?\{\{svg:([a-z0-9-]+)\}\}(?:</p>)?")


def _index():
	with open(os.path.join(HELP_DIR, "index.json")) as f:
		return json.load(f)


def _source(slug):
	if not SLUG.match(slug or ""):
		return None
	path = os.path.join(HELP_DIR, "pages", f"{slug}.md")
	if not os.path.exists(path):
		return None
	with open(path, encoding="utf-8") as f:
		return f.read()


def _title(text, slug):
	for line in text.splitlines():
		if line.startswith("# "):
			return line[2:].strip()
	return slug.replace("-", " ").capitalize()


def _svg(name):
	path = os.path.join(HELP_DIR, "svg", f"{name}.svg")
	if not os.path.exists(path):
		return ""
	with open(path, encoding="utf-8") as f:
		return f'<figure class="rh-figure">{f.read()}</figure>'


@frappe.whitelist()
def get_toc():
	"""[{title, pages: [{slug, title}]}]"""
	out = []
	for section in _index():
		pages = []
		for slug in section["pages"]:
			text = _source(slug)
			if text is not None:
				pages.append({"slug": slug, "title": _title(text, slug)})
		out.append({"title": section["title"], "pages": pages})
	return out


@frappe.whitelist()
def get_page(slug):
	text = _source(slug)
	if text is None:
		frappe.throw(frappe._("Help page {0} not found").format(slug), frappe.DoesNotExistError)
	html = md_to_html(text) or ""
	html = SVG_TOKEN.sub(lambda m: _svg(m.group(1)), html)
	# links between guides
	html = re.sub(r'href="help:([a-z0-9-]+)(#[^"]*)?"',
	              lambda m: f'href="/desk/ren-help/{m.group(1)}{m.group(2) or ""}" data-help="{m.group(1)}"', html)
	return {"slug": slug, "title": _title(text, slug), "html": html}


@frappe.whitelist()
def search(query):
	"""Guides whose text has every word of the query: [{slug, title, snippet}]"""
	words = [w for w in (query or "").lower().split() if len(w) > 1][:6]
	if not words:
		return []
	out = []
	for section in _index():
		for slug in section["pages"]:
			text = _source(slug)
			if text is None:
				continue
			plain = re.sub(r"\{\{svg:[^}]+\}\}|[#*`>\[\]]|\(help:[^)]+\)", " ", text)
			low = plain.lower()
			if all(w in low for w in words):
				at = low.find(words[0])
				snippet = " ".join(plain[max(at - 60, 0): at + 120].split())
				out.append({"slug": slug, "title": _title(text, slug), "snippet": snippet})
	return out
