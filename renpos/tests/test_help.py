# -*- coding: utf-8 -*-
"""The guides (api/help.py): every page renders, illustrations are inlined, links point to real guides."""

import re

import frappe
from frappe.tests.utils import FrappeTestCase

from renpos.api import help as H


class TestHelp(FrappeTestCase):
    def test_guides_render_and_link_to_each_other(self):
        slugs = [p["slug"] for s in H.get_toc() for p in s["pages"]]
        self.assertIn("overview", slugs)
        pages = {s: H.get_page(s)["html"] for s in slugs}
        for slug, html in pages.items():
            self.assertNotIn("{{svg", html, slug)
            self.assertNotIn('href="help:', html, slug)
            for target, anchor in re.findall(r'href="/desk/ren-help/([a-z0-9-]+)(?:#([^"]*))?"', html):
                self.assertIn(target, pages, f"{slug} links to a missing guide {target}")
                if anchor:
                    self.assertIn(f'id="{anchor}"', pages[target], f"{slug} links to a missing heading {target}#{anchor}")
        self.assertIn("<svg", pages["overview"])

    def test_bad_slugs_and_search(self):
        self.assertRaises(frappe.DoesNotExistError, H.get_page, "../hooks")
        self.assertRaises(frappe.DoesNotExistError, H.get_page, "no-such-guide")
        self.assertTrue(any(r["slug"] == "delivery" for r in H.search("delivery zones")))
        self.assertEqual(H.search("x"), [])
