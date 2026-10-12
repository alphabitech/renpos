import { useState, useEffect, useRef } from "react";
import { Loader2, MoveLeft } from "lucide-react";
import Modal from "@c/ui/Modal";

/**
 * HelpDialog — a Ren POS guide (renpos/help, api/help.py) shown over the
 * current screen, so reading it never takes the person out of what they are
 * doing. Links to other guides open inside the dialog; Back returns.
 */
export default function HelpDialog({ onClose, slug }) {
  // mounted only while open: the parent renders it conditionally
  const [stack, setStack] = useState(() => [slug]);
  const [pages, setPages] = useState({}); // slug -> {title, html} | {error}
  const body = useRef(null);
  const current = stack[stack.length - 1];
  const page = pages[current];

  useEffect(() => {
    if (!current || pages[current]) return;
    frappe.xcall("renpos.api.help.get_page", { slug: current }).then(
      (r) => setPages((p) => ({ ...p, [current]: r })),
      () => setPages((p) => ({ ...p, [current]: { error: __("This guide doesn't exist.") } }))
    );
  }, [current, pages]);

  useEffect(() => {
    body.current?.closest(".overflow-y-auto")?.scrollTo(0, 0);
  }, [page]);

  // Links between guides open here. A native listener on the content: the
  // dialog is portaled to <body>, where the Desk router also listens for
  // clicks on links, so React's handler would run too late to stop it.
  const currentRef = useRef(current);
  useEffect(() => { currentRef.current = current; }, [current]);
  useEffect(() => {
    const el = body.current;
    if (!el) return;
    const onClick = (e) => {
      const a = e.target.closest("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const guide = a.dataset.help;
      const anchor = href.includes("#") ? href.split("#")[1] : null;
      if (guide || href.startsWith("#")) {
        e.preventDefault();
        e.stopPropagation();
        if (guide && guide !== currentRef.current) {
          setStack((s) => [...s, guide]);
        } else if (anchor) {
          el.querySelector(`#${CSS.escape(anchor)}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      } else if (/^https?:/.test(href)) {
        a.target = "_blank";
      }
    };
    el.addEventListener("click", onClick);
    return () => el.removeEventListener("click", onClick);
  }, []);

  return (
    <Modal
      open
      onClose={onClose}
      size="lg"
      title={
        <span className="flex items-center gap-2">
          {stack.length > 1 && (
            <button onClick={() => setStack((s) => s.slice(0, -1))}
              className="p-1 rounded-lg hover:bg-accent" title={__("Back")}>
              <MoveLeft size={18} />
            </button>
          )}
          {page?.title || __("Help")}
        </span>
      }
    >
      <div ref={body} className="ren-help-body px-6 py-4">
        {page?.error && <p className="opacity-70">{page.error}</p>}
        {!page && (
          <div className="flex justify-center py-12 opacity-60"><Loader2 className="animate-spin" /></div>
        )}
        {page?.html && (
          <div className="prose prose-sm sm:prose-base dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: page.html }} />
        )}
      </div>
    </Modal>
  );
}
