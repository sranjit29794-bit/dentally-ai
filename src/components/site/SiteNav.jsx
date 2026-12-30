import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { cn } from "@/lib/utils";

const NAV = [
  {
    label: "Platform",
    items: [
      { title: "AI Receptionist", desc: "Every inbound call answered", to: "/platform/ai-receptionist" },
      { title: "Outbound AI", desc: "Recall and reactivation on autopilot", to: "/platform/outbound" },
      { title: "AI Analytics", desc: "See what your front desk is doing", to: "/platform/analytics" },
    ],
  },
  {
    label: "Solutions",
    items: [
      { title: "Dental Practices", desc: "General dentistry teams", to: "/solutions/dental-practices" },
      { title: "Orthodontic Practices", desc: "Consults and long treatment plans", to: "/solutions/orthodontics" },
      { title: "Multi-Location", desc: "One front desk across locations", to: "/solutions/multi-location" },
    ],
  },
  { label: "Integrations", to: "/integrations" },
  {
    label: "Resources",
    items: [
      { title: "Blog", desc: "Field notes on practice operations", to: "/resources/blog" },
      { title: "FAQs", desc: "How Cedarline works", to: "/resources/faqs" },
      { title: "ROI Calculator", desc: "Estimate recovered revenue", to: "/resources/roi-calculator" },
    ],
  },
  { label: "About", to: "/about" },
];

export default function SiteNav() {
  const [open, setOpen] = useState(null);
  const [mobile, setMobile] = useState(false);
  const { navigateToLogin } = useAuth();

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobile]);

  return (
    <>
      <div className="bg-evergreen-950 px-4 py-2 text-center text-[11.5px] tracking-[0.01em] text-evergreen-100">
        Meet the next generation of intelligent dental practice operations.
      </div>

      <div className="sticky top-0 z-50 pt-3">
        <div className="container-page">
          <nav className="flex items-center justify-between gap-3 rounded-full border border-evergreen-100 bg-white/95 px-4 py-2.5 shadow-soft backdrop-blur-md sm:px-5">
            <Link to="/" className="flex items-center gap-2 pl-1" aria-label="Cedarline home">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-evergreen-900">
                <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-evergreen-100" />
              </span>
              <span className="font-display text-[17px] font-medium tracking-[-0.02em] text-evergreen-950">
                Cedarline
              </span>
            </Link>

            <div className="hidden items-center gap-0.5 lg:flex">
              {NAV.map((item) =>
                item.items ? (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpen(item.label)}
                    onMouseLeave={() => setOpen(null)}
                  >
                    <button
                      type="button"
                      onClick={() => setOpen(open === item.label ? null : item.label)}
                      className={cn(
                        "flex items-center gap-1 rounded-full px-3 py-2 text-[13px] font-medium text-evergreen-800 transition hover:bg-evergreen-50",
                        open === item.label && "bg-evergreen-50"
                      )}
                    >
                      {item.label}
                      <ChevronDown className={cn("h-3.5 w-3.5 transition", open === item.label && "rotate-180")} />
                    </button>
                    {open === item.label ? (
                      <div className="absolute left-0 top-full w-[310px] pt-2">
                        <div className="animate-fade-rise rounded-[18px] border border-evergreen-100 bg-white p-2 shadow-lift">
                          {item.items.map((sub) => (
                            <Link
                              key={sub.to}
                              to={sub.to}
                              onClick={() => setOpen(null)}
                              className="group flex items-start justify-between gap-3 rounded-[12px] px-3 py-2.5 transition hover:bg-evergreen-50"
                            >
                              <span>
                                <span className="block text-[13px] font-medium text-evergreen-950">{sub.title}</span>
                                <span className="mt-0.5 block text-[11.5px] text-evergreen-600">{sub.desc}</span>
                              </span>
                              <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-evergreen-300 transition group-hover:text-evergreen-600" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="rounded-full px-3 py-2 text-[13px] font-medium text-evergreen-800 transition hover:bg-evergreen-50"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigateToLogin()}
                className="hidden rounded-full px-3 py-2 text-[13px] font-medium text-evergreen-800 transition hover:bg-evergreen-50 sm:block"
              >
                Sign In
              </button>
              <Link
                to="/book-demo"
                className="focus-ring hidden rounded-full bg-evergreen-900 px-4 py-2.5 text-[13px] font-medium text-white transition hover:bg-evergreen-800 sm:block"
              >
                Book a Demo
              </Link>
              <button
                type="button"
                aria-label="Open menu"
                onClick={() => setMobile(true)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-evergreen-100 text-evergreen-900 lg:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </nav>
        </div>
      </div>

      {mobile ? (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-white px-5 pb-10 pt-5 lg:hidden">
          <div className="flex items-center justify-between">
            <span className="font-display text-[17px] font-medium text-evergreen-950">Cedarline</span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobile(false)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-evergreen-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-8 space-y-7">
            {NAV.map((item) => (
              <div key={item.label}>
                {item.items ? (
                  <>
                    <p className="eyebrow">{item.label}</p>
                    <div className="mt-3 space-y-1">
                      {item.items.map((sub) => (
                        <Link
                          key={sub.to}
                          to={sub.to}
                          onClick={() => setMobile(false)}
                          className="block rounded-[12px] px-3 py-2.5 text-[15px] font-medium text-evergreen-900 hover:bg-evergreen-50"
                        >
                          {sub.title}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link
                    to={item.to}
                    onClick={() => setMobile(false)}
                    className="block rounded-[12px] px-3 py-2.5 text-[15px] font-medium text-evergreen-900 hover:bg-evergreen-50"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </div>
          <div className="mt-8 space-y-3">
            <Link
              to="/book-demo"
              onClick={() => setMobile(false)}
              className="block rounded-full bg-evergreen-900 px-5 py-3.5 text-center text-[14px] font-medium text-white"
            >
              Book a Demo
            </Link>
            <button
              type="button"
              onClick={() => { setMobile(false); navigateToLogin(); }}
              className="block w-full rounded-full border border-evergreen-200 px-5 py-3.5 text-center text-[14px] font-medium text-evergreen-900"
            >
              Sign In
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}