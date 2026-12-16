import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { profile } from "../data/content";
import { GitHubIcon, LinkedInIcon, Reveal } from "./ui";

const channels = [
  {
    label: "LinkedIn",
    value: "in/aun-shamsi",
    href: profile.linkedin,
    Icon: LinkedInIcon,
  },
  {
    label: "GitHub",
    value: `github.com/${profile.githubUser}`,
    href: profile.github,
    Icon: GitHubIcon,
  },
];

export default function Contact() {
  const list = profile.email
    ? [
        ...channels,
        {
          label: "Email",
          value: profile.email,
          href: `mailto:${profile.email}`,
          Icon: Mail,
        },
      ]
    : channels;

  return (
    <section id="contact" className="section">
      <div className="container-site">
        <Reveal>
          <div className="spot relative overflow-hidden rounded-[28px] border border-teal/25 bg-gradient-to-br from-[#1C4547] via-[#173340] to-navy p-8 text-ivory shadow-lift sm:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-teal/30 blur-[100px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-dusty/20 blur-[100px]"
            />
            <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
              <div>
                <p className="flex items-center gap-3 text-sm font-medium text-sage">
                  <span className="h-px w-8 bg-sage/60" aria-hidden="true" />
                  Contact
                </p>
                <h2 className="mt-3 text-3xl font-bold leading-[1.05] tracking-[-0.02em] sm:text-5xl">
                  Let's Build Something Intelligent.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-ivory/65 sm:text-lg">
                  I'm always interested in connecting with developers, AI
                  enthusiasts, and professionals working on innovative
                  technology.
                </p>
                <p className="mt-6 flex items-center gap-2 text-sm text-ivory/55">
                  <MapPin className="h-4 w-4 text-sage" aria-hidden="true" />{" "}
                  {profile.location}
                </p>
              </div>
              <ul className="grid gap-3">
                {list.map(({ label, value, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(href.startsWith("mailto:")
                        ? {}
                        : { target: "_blank", rel: "noopener noreferrer" })}
                      className="group flex min-h-[64px] items-center gap-4 rounded-2xl border border-ivory/10 bg-ivory/[0.05] p-4 transition hover:-translate-y-0.5 hover:border-sage/50 hover:bg-ivory/[0.09]"
                    >
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-teal text-white transition group-hover:bg-[#5A9D99]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm text-ivory/50">
                          {label}
                        </span>
                        <span className="block truncate font-medium text-ivory">
                          {value}
                        </span>
                      </span>
                      <ArrowUpRight className="ml-auto h-5 w-5 shrink-0 text-ivory/40 transition group-hover:text-sage" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
