"use client";

const cols = [
  {
    title: "Buy",
    links: ["Browse Listings", "Register as Buyer", "Acquisition Criteria", "Due Diligence Support", "Business Finance"],
  },
  {
    title: "Sell",
    links: ["Sell My Business", "Free Valuation", "Exit Planning", "Confidential Listing", "Succession Planning"],
  },
  {
    title: "Company",
    links: ["About CSTONE", "Our Process", "Industries", "Case Studies", "Contact Us"],
  },
  {
    title: "Legal",
    links: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Disclaimer"],
  },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#0D1321", borderTop: "1px solid rgba(201,169,110,0.12)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="text-xl font-black tracking-widest text-white mb-3" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
              C<span style={{ color: "#C9A96E" }}>STONE</span>
            </div>
            <p className="text-sm text-[#8892A4] leading-relaxed mb-5">
              Scotland&apos;s trusted business acquisition network. Connecting buyers and sellers since 2018.
            </p>
            <div className="flex gap-3">
              {["in", "𝕏", "f"].map(s => (
                <a key={s} href="#" className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-[#8892A4] hover:text-[#C9A96E] transition-colors"
                  style={{ background: "rgba(201,169,110,0.05)", border: "1px solid rgba(201,169,110,0.1)" }}>
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {cols.map(col => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map(l => (
                  <li key={l}>
                    <a href="#" className="text-sm text-[#8892A4] hover:text-[#C9A96E] transition-colors">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t flex flex-col sm:flex-row justify-between gap-4 text-xs text-[#8892A4]"
          style={{ borderColor: "rgba(201,169,110,0.08)" }}>
          <p>© 2024 CSTONE Businesses For Sale Scotland. All rights reserved.</p>
          <p>Edinburgh, Scotland · enquiries@cstone.co.uk</p>
        </div>
      </div>
    </footer>
  );
}
