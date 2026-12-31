import type { MainData } from "@/app/lib/types";

const sections = [
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Expertise", href: "#expertise" },
  { label: "Work", href: "#work" },
  { label: "Approach", href: "#ai" },
  { label: "Contact", href: "#contact" },
];

const linkClass =
  "inline-flex min-h-11 items-center text-small text-rule transition-colors duration-base hover:text-paper";

function Footer({ data }: { data: MainData }) {
  if (!data) return null;

  return (
    <footer className="on-ink bg-ink text-paper">
      <h2 className="sr-only">Site footer</h2>
      <div className="page-x py-20 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="font-display text-2xl font-extrabold tracking-[-0.045em]">
              {data.name}
              <span aria-hidden="true" className="ml-[0.06em] inline-block h-[0.16em] w-[0.16em] bg-lime" />
            </p>
            <p className="mt-4 max-w-sm text-small text-rule">{data.tagline}</p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <nav aria-labelledby="footer-sections">
              <h3 id="footer-sections" className="label text-rule">Sections</h3>
              <ul className="mt-4">
                {sections.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} className={linkClass}>{s.label}</a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-labelledby="footer-elsewhere">
              <h3 id="footer-elsewhere" className="label text-rule">Elsewhere</h3>
              <ul className="mt-4">
                {data.social?.map((link) => (
                  <li key={link.url}>
                    <a href={link.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h3 className="label text-rule">Contact</h3>
              <ul className="mt-4">
                <li>
                  <a href={`mailto:${data.email}`} className={`${linkClass} break-all`}>
                    Email
                  </a>
                </li>
                {data.resumedownload && (
                  <li>
                    <a href={data.resumedownload} download="Thabo_Mponya_CV_Modern.pdf" className={linkClass}>
                      Download CV
                    </a>
                  </li>
                )}
                <li className="flex min-h-11 items-center text-small text-rule">
                  {data.location}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-paper/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="label text-rule">
            &copy; {new Date().getFullYear()} {data.name}
          </p>
          <a
            href="#hero"
            className="label inline-flex min-h-11 items-center text-rule transition-colors duration-base hover:text-paper"
          >
            Back to top
          </a>
        </div>

        <p className="mt-16 font-display text-tagline font-extrabold text-paper">
          Engineering that holds up
          <span aria-hidden="true" className="ml-[0.06em] inline-block h-[0.16em] w-[0.16em] bg-lime" />
        </p>
      </div>
    </footer>
  );
}

export default Footer;
