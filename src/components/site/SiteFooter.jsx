import { Link } from "@tanstack/react-router";

const COLUMNS = [
  {
    title: "Platform",
    links: [
      { label: "AI Receptionist", to: "/platform/ai-receptionist" },
      { label: "Outbound AI", to: "/platform/outbound" },
      { label: "AI Analytics", to: "/platform/analytics" },
      { label: "Integrations", to: "/integrations" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Dental Clinics", to: "/solutions/dental-practices" },
      { label: "Orthodontic Practices", to: "/solutions/orthodontics" },
      { label: "Multi-location Practices", to: "/solutions/multi-location" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", to: "/resources/blog" },
      { label: "FAQs", to: "/resources/faqs" },
      { label: "ROI Calculator", to: "/resources/roi-calculator" },
      { label: "Book a Demo", to: "/book-demo" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
      { label: "Privacy Policy", to: "/privacy" },
      { label: "Terms of Service", to: "/terms" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-evergreen-100 bg-white">
      <div className="container-page py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-evergreen-900">
                <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-evergreen-100" />
              </span>
              <span className="font-display text-[17px] font-medium tracking-[-0.02em] text-evergreen-950">
                Cedarline
              </span>
            </Link>
            <p className="mt-4 max-w-[280px] text-[13px] leading-relaxed text-evergreen-600">
              An intelligent front desk for dental and orthodontic practices. Every call answered, every patient
              followed up.
            </p>
            <Link
              to="/book-demo"
              className="mt-6 inline-flex rounded-full bg-evergreen-900 px-4 py-2.5 text-[13px] font-medium text-white transition hover:bg-evergreen-800"
            >
              Book a Demo
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-evergreen-500">
                  {col.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-[13px] text-evergreen-700 transition hover:text-evergreen-950"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-evergreen-100 pt-6 text-[11.5px] text-evergreen-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Cedarline. An independent product concept.</p>
          <p className="max-w-[520px] sm:text-right">
            Product demonstrations use synthetic data. Cedarline is a working prototype and does not claim HIPAA
            certification or live clinical integrations.
          </p>
        </div>
      </div>
    </footer>
  );
}