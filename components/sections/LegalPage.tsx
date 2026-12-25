import NextLink from "next/link";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Link } from "@/components/ui/Link";
import { LogoMark } from "@/components/ui/LogoMark";
import { Text } from "@/components/ui/Text";
import { brandName, launchCtas, webAppHref } from "@/lib/content";

/** Contact for questions and data requests. Confirm the mailbox before launch. */
export const legalContactEmail = "support@medeula.com";

export type LegalSection = {
  id: string;
  heading: string;
  body: ReactNode;
};

type LegalPageProps = {
  kicker: string;
  title: string;
  summary: string;
  effective: { label: string; iso: string };
  sections: LegalSection[];
};

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
] as const;

/** Editorial layout shared by `/privacy` and `/terms`. */
export function LegalPage({ kicker, title, summary, effective, sections }: LegalPageProps) {
  return (
    <div className="min-h-dvh bg-paper text-ink">
      <Container
        as="header"
        className="sticky top-0 z-10 flex h-nav items-center justify-between border-b border-line bg-paper/90 backdrop-blur-sm"
      >
        <Text
          as={NextLink}
          href="/"
          variant="brand"
          className="flex items-center gap-2.5 transition-colors duration-(--duration-hover) hover:text-accent"
        >
          <LogoMark className="size-7 text-ink" />
          {brandName}
        </Text>

        <nav aria-label="Legal" className="flex items-center gap-6">
          <Text
            as={NextLink}
            href="/privacy"
            variant="body"
            className="hidden text-ink-soft transition-colors duration-(--duration-hover) hover:text-accent sm:inline"
          >
            Privacy
          </Text>
          <Text
            as={NextLink}
            href="/terms"
            variant="body"
            className="hidden text-ink-soft transition-colors duration-(--duration-hover) hover:text-accent sm:inline"
          >
            Terms
          </Text>
          <ButtonLink href={webAppHref} look="dark-sm">
            {launchCtas.nav.label}
          </ButtonLink>
        </nav>
      </Container>

      <Container as="div" className="py-12 sm:py-16 lg:py-24">
        <main
          id="main"
          className="mx-auto max-w-page lg:grid lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-x-12"
        >
          <header className="flex flex-col gap-5 border-b border-line pb-10 lg:col-span-2">
            <Text variant="kicker" className="text-accent">
              {kicker}
            </Text>
            <Text as="h1" variant="heading-compact">
              {title}
            </Text>
            <Text variant="lead" className="max-w-reading text-pretty text-copy">
              {summary}
            </Text>
            <Text variant="mono-sm" className="text-muted">
              Effective <time dateTime={effective.iso}>{effective.label}</time> · Applies to
              medeula.com, chat.medeula.com, and the {brandName} Android app
            </Text>
          </header>

          <nav
            aria-label="On this page"
            className="mt-10 border-b border-line pb-8 lg:sticky lg:top-28 lg:mt-12 lg:self-start lg:border-0 lg:pb-0"
          >
            <Text variant="overline" className="text-muted">
              On this page
            </Text>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2.5 lg:flex-col lg:gap-y-3">
              {sections.map((section) => (
                <li key={section.id}>
                  <Link href={`#${section.id}`} variant="body-sm" tone="nav">
                    {section.heading}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-10 flex min-w-0 flex-col gap-12 lg:mt-12">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="flex scroll-mt-24 flex-col gap-3"
              >
                <Text as="h2" variant="title" className="text-ink">
                  {section.heading}
                </Text>
                <div className="flex flex-col gap-3 text-copy">{section.body}</div>
              </section>
            ))}
          </div>
        </main>
      </Container>

      <Container as="footer" className="border-t border-line py-8">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-4 text-muted">
          <Text variant="mono-sm">© 2026 {brandName}</Text>
          <ul className="flex gap-5">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Text
                  as={NextLink}
                  href={link.href}
                  variant="mono-sm"
                  className="text-muted transition-colors duration-(--duration-hover) hover:text-accent"
                >
                  {link.label}
                </Text>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </div>
  );
}
