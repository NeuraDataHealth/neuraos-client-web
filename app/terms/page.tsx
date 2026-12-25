import type { Metadata } from "next";
import {
  LegalPage,
  legalContactEmail,
  type LegalSection,
} from "@/components/sections/LegalPage";
import { Link } from "@/components/ui/Link";
import { Text } from "@/components/ui/Text";
import { brandName } from "@/lib/content";

export const metadata: Metadata = {
  title: `Terms of Service — ${brandName}`,
  description: `The terms for using ${brandName} on the web and on Android.`,
};

const contactLink = (
  <Link href={`mailto:${legalContactEmail}`} variant="reading" className="underline underline-offset-4">
    {legalContactEmail}
  </Link>
);

const sections: LegalSection[] = [
  {
    id: "acceptance",
    heading: "1. Acceptance of terms",
    body: (
      <Text variant="reading">
        By using medeula.com, chat.medeula.com, or the {brandName} Android app, you agree to these
        Terms and to our Privacy Policy. If you don&apos;t agree, please don&apos;t use {brandName}.
      </Text>
    ),
  },
  {
    id: "learning-not-decisions",
    heading: "2. For learning, not medical decisions",
    body: (
      <>
        <Text variant="reading">
          {brandName} is for learning, not medical decisions. Its answers draw on the textbooks in our
          library and, when web search is used, on web sources. AI can produce text that is incomplete,
          outdated, or wrong. {brandName} does not diagnose, prescribe, or recommend treatment for an
          individual patient.
        </Text>
        <Text variant="reading">
          Before you rely on any answer for care or any other decision, check it against primary sources
          and your own professional judgment.
        </Text>
      </>
    ),
  },
  {
    id: "accounts",
    heading: "3. Accounts & eligibility",
    body: (
      <Text variant="reading">
        You sign in with a Google account. You are responsible for activity under it and for keeping
        your device and sign-in secure. Give accurate profile information, and make sure you are legally
        able to use {brandName} where you live. We may suspend or end access if we detect abuse,
        automated scraping, or a breach of these Terms.
      </Text>
    ),
  },
  {
    id: "acceptable-use",
    heading: "4. Acceptable use & patient information",
    body: (
      <>
        <Text variant="reading">
          Don&apos;t enter identifiable patient information, such as names, dates of birth, contact
          details, or medical record numbers. {brandName} doesn&apos;t remove identifiers for you.
        </Text>
        <Text variant="reading">
          Don&apos;t try to access other people&apos;s chats or group rooms, scrape or disrupt the
          service, or interfere with other users.
        </Text>
      </>
    ),
  },
  {
    id: "intellectual-property",
    heading: "5. Content & intellectual property",
    body: (
      <>
        <Text variant="reading">
          You keep ownership of the questions and other text you submit. You give {brandName} a limited
          license to process that text to provide and secure the service for you.
        </Text>
        <Text variant="reading">
          {brandName}&apos;s software, design, and branding belong to {brandName} or its licensors.
          Textbook excerpts, images, and other third-party material shown in {brandName} remain the
          property of their authors and publishers. Use them for your own learning, and don&apos;t copy
          or redistribute them.
        </Text>
      </>
    ),
  },
  {
    id: "availability-and-liability",
    heading: "6. Availability & liability",
    body: (
      <>
        <Text variant="reading">
          {brandName} is provided &ldquo;as is&rdquo; and &ldquo;as available,&rdquo; without warranties
          of any kind, to the fullest extent the law allows. We may change, pause, or discontinue
          features at any time.
        </Text>
        <Text variant="reading">
          To the maximum extent permitted by law, {brandName} is not liable for indirect, incidental,
          special, or consequential damages, or for any clinical or professional outcome that results
          from using its answers.
        </Text>
      </>
    ),
  },
  {
    id: "changes-and-contact",
    heading: "7. Changes & contact",
    body: (
      <Text variant="reading">
        We may revise these Terms by posting an updated version here with a new effective date.
        Continued use after changes take effect means you accept them. Questions about these Terms can
        go to {contactLink}.
      </Text>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      kicker="Terms"
      title="Terms of Service"
      summary="The rules for using Medeula on the web and on Android."
      effective={{ label: "December 25, 2026", iso: "2026-12-25" }}
      sections={sections}
    />
  );
}
