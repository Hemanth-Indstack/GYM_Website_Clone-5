import { useEffect, useState } from "react";

const links = [
  { id: "home", label: "Home" },
  { id: "classes", label: "Classes" },
  { id: "active", label: "Get Active" },
  { id: "popular", label: "Popular" },
  { id: "trainers", label: "Trainers" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    const yOffset = -80; // navbar height
    const y =
      el.getBoundingClientRect().top + window.pageYOffset + yOffset;

    window.scrollTo({ top: y, behavior: "smooth" });
    setOpen(false);
  };

  // lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  return (
    <>
      {/* HEADER */}
      <header className="fixed top-0 w-full z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <img
            src="https://assets.nicepagecdn.com/d2cc3eaa/2602318/images/default-logo.png"
            alt="Logo"
            className="h-10"
          />

          <button
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="text-2xl font-bold"
          >
            ☰
          </button>
        </div>
      </header>

      {/* OVERLAY MENU */}
      {open && (
        <div className="fixed inset-0 bg-black/90 z-50 flex flex-col items-center justify-center space-y-8 text-white text-xl tracking-wide">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="hover:text-purple-400 transition"
            >
              {link.label}
            </button>
          ))}

          <button
            onClick={() => setOpen(false)}
            className="mt-12 text-sm opacity-70 hover:opacity-100"
          >
            CLOSE
          </button>
        </div>
      )}
    </>
  );
}
