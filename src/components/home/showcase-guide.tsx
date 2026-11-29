import { Link } from "react-router";
const experiences = [
  { n: "01", title: "Find a property", desc: "Search by property type and price, save favourites, explore photos and try the mortgage calculator.", to: "/properties", action: "Browse listings" },
  { n: "02", title: "Try the buyer journey", desc: "Open a listing and request a sample viewing, or submit a fictional enquiry to see the contact workflow.", to: "/contact?type=tour", action: "Try an enquiry" },
  { n: "03", title: "Manage the agency", desc: "Sign in with pre-filled demo details. Edit properties, manage tours, read messages and explore agent management.", to: "/admin", action: "Launch CRM" },
];
export default function ShowcaseGuide() {
  return <section aria-labelledby="explore-estatepoint" className="border-y bg-[#f5f3ed] py-16 text-[#172e3d] md:py-24"><div className="page-container">
    <div className="mb-10 grid gap-5 md:grid-cols-2 md:items-end"><div><p className="type-eyebrow text-[#486674]">THE INTERACTIVE SHOWCASE / VYLINO</p><h2 id="explore-estatepoint" className="mt-3 font-serif text-4xl tracking-tight md:text-6xl">More than a property website.</h2></div><p className="max-w-md text-base leading-relaxed text-[#486674]">Experience the public website and the agency's operational workspace. Every record is fictional; changes are saved only in this browser.</p></div>
    <div className="grid gap-4 md:grid-cols-3">{experiences.map((item) => <article key={item.n} className="flex min-h-64 flex-col rounded-xl border border-[#d4d9d8] bg-white p-6"><span className="text-xs font-semibold tracking-widest text-[#486674]">EXPERIENCE {item.n}</span><h3 className="mt-6 text-2xl font-semibold tracking-tight">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-[#486674]">{item.desc}</p><Link to={item.to} className="mt-auto pt-6 font-semibold underline underline-offset-4 focus-ring">{item.action} ↗</Link></article>)}</div>
    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#172e3d] p-5 text-white"><p className="text-sm">Want this solution for your own property agency? <span className="block text-white/70">Custom websites and business management systems by VYLINO.</span></p><a href="https://vylino.com/" className="rounded-md bg-white px-5 py-3 font-semibold text-[#172e3d] focus-ring">Discuss your project ↗</a></div>
  </div></section>;
}
