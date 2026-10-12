// Ren POS guides: /desk/ren-help/<guide>. Content: renpos/help (api/help.py).

frappe.pages["ren-help"].on_page_load = function (wrapper) {
	const page = frappe.ui.make_app_page({ parent: wrapper, title: __("Ren POS Help"), single_column: true });
	wrapper.ren_help = new RenHelp(page, wrapper);
};

frappe.pages["ren-help"].on_page_show = function (wrapper) {
	wrapper.ren_help?.show(frappe.get_route()[1]);
};

class RenHelp {
	constructor(page, wrapper) {
		this.page = page;
		this.$body = $(`
			<div class="rh">
				<aside class="rh-nav">
					<input type="search" class="form-control rh-search" placeholder="${__("Search the guides")}">
					<div class="rh-results"></div>
					<nav class="rh-toc"></nav>
				</aside>
				<article class="rh-page"><div class="rh-loading text-muted">${__("Loading…")}</div></article>
			</div>
		`).appendTo(page.main);
		this.$toc = this.$body.find(".rh-toc");
		this.$page = this.$body.find(".rh-page");
		this.$results = this.$body.find(".rh-results");

		// links between guides stay inside the page
		this.$body.on("click", "a[data-help]", (e) => {
			e.preventDefault();
			const href = $(e.currentTarget).attr("href");
			const anchor = href.includes("#") ? href.split("#")[1] : null;
			this.go($(e.currentTarget).data("help"), anchor);
		});
		this.$body.on("input", ".rh-search", frappe.utils.debounce((e) => this.search(e.target.value), 250));

		this.ready = frappe.xcall("renpos.api.help.get_toc").then((toc) => {
			this.toc = toc;
			this.renderToc();
		});
	}

	go(slug, anchor) {
		frappe.set_route("ren-help", slug);
		this.show(slug, anchor);
	}

	async show(slug, anchor) {
		await this.ready;
		slug = slug || this.toc?.[0]?.pages?.[0]?.slug;
		if (!slug || slug === this.current) return this.scrollTo(anchor);
		this.current = slug;
		this.$toc.find("a").removeClass("active").filter(`[data-slug="${slug}"]`).addClass("active");
		try {
			const r = await frappe.xcall("renpos.api.help.get_page", { slug });
			this.page.set_title(r.title);
			this.$page.html(`<div class="rh-content">${r.html}</div>${this.nextLink(slug)}`);
			this.$page.find(".rh-content a[href^='http']").attr("target", "_blank");
			window.scrollTo(0, 0);
			this.scrollTo(anchor);
		} catch (e) {
			this.$page.html(`<p class="text-muted">${__("This guide doesn't exist.")}</p>`);
		}
	}

	scrollTo(anchor) {
		if (!anchor) return;
		const el = this.$page.find(`#${CSS.escape(anchor)}`)[0];
		el?.scrollIntoView({ behavior: "smooth", block: "start" });
	}

	renderToc() {
		this.$toc.html(
			this.toc
				.map(
					(s) => `
				<div class="rh-section">
					<div class="rh-section-title">${frappe.utils.escape_html(__(s.title))}</div>
					${s.pages
						.map((p) => `<a href="/desk/ren-help/${p.slug}" data-help="${p.slug}" data-slug="${p.slug}">${frappe.utils.escape_html(__(p.title))}</a>`)
						.join("")}
				</div>`
				)
				.join("")
		);
	}

	nextLink(slug) {
		const all = this.toc.flatMap((s) => s.pages);
		const i = all.findIndex((p) => p.slug === slug);
		const next = all[i + 1];
		return next
			? `<a class="rh-next" href="/desk/ren-help/${next.slug}" data-help="${next.slug}">${__("Next")}: ${frappe.utils.escape_html(__(next.title))} →</a>`
			: "";
	}

	async search(q) {
		if (!q || q.trim().length < 2) {
			this.$results.empty();
			this.$toc.show();
			return;
		}
		const rows = await frappe.xcall("renpos.api.help.search", { query: q });
		this.$toc.hide();
		this.$results.html(
			rows.length
				? rows
						.map(
							(r) => `<a href="/desk/ren-help/${r.slug}" data-help="${r.slug}" class="rh-hit">
								<b>${frappe.utils.escape_html(__(r.title))}</b>
								<span class="text-muted">${frappe.utils.escape_html(r.snippet)}…</span></a>`
						)
						.join("")
				: `<div class="text-muted small p-2">${__("Nothing found")}</div>`
		);
	}
}
