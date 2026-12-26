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
  title: `Privacy Policy — ${brandName}`,
  description: `What ${brandName} collects when you sign in, chat, and give feedback, and how we protect it.`,
};

const contactLink = (
  <Link href={`mailto:${legalContactEmail}`} variant="reading" className="underline underline-offset-4">
    {legalContactEmail}
  </Link>
);

const sections: LegalSection[] = [
  {
    id: "overview",
    heading: "1. Overview",
    body: (
      <Text variant="reading">
        {brandName} is an AI learning assistant for medicine and health care. This policy covers
        medeula.com, the web app at chat.medeula.com, and the {brandName} Android app. It explains
        what we collect, why, who processes it, and the choices you have.
      </Text>
    ),
  },
  {
    id: "what-we-collect",
    heading: "2. What we collect",
    body: (
      <ul className="list-disc space-y-3 pl-5 marker:text-muted">
        <Text as="li" variant="reading">
          <span className="text-ink">Google sign-in details.</span> Your email address and the name
          and profile picture Google provides. We never see your Google password.
        </Text>
        <Text as="li" variant="reading">
          <span className="text-ink">Profile.</span> The role and age band you select, such as Doctor
          or MBBS student.
        </Text>
        <Text as="li" variant="reading">
          <span className="text-ink">Chats.</span> Your questions and the answers, including the
          sources they cite. When you&apos;re signed in, chats are saved to your account so you can
          reopen them later. When you&apos;re signed out, they stay in your browser only, up to 30
          conversations.
        </Text>
        <Text as="li" variant="reading">
          <span className="text-ink">Feedback.</span> Whether an answer helped (thumbs up or down) and
          an optional reason you choose from a fixed list.
        </Text>
        <Text as="li" variant="reading">
          <span className="text-ink">Usage.</span> When sessions start and end, how long you&apos;re
          active, actions such as clearing your history, the length of each question (never its
          text), your device type, language setting, and time zone.
        </Text>
        <Text as="li" variant="reading">
          <span className="text-ink">Group rooms.</span> If you join a group room, its members can see
          your name, your profile picture, and the messages you post there.
        </Text>
        <Text as="li" variant="reading">
          <span className="text-ink">Operational logs.</span> Basic server diagnostics, such as errors
          and request timing, to keep the service running.
        </Text>
      </ul>
    ),
  },
  {
    id: "how-we-use",
    heading: "3. How we use it",
    body: (
      <>
        <Text variant="reading">
          We use this information to sign you in, show your saved chats, generate answers, keep the
          service secure and reliable, and understand how the service is used. We don&apos;t sell your
          personal information or use it for advertising, and the app doesn&apos;t load third-party
          advertising or analytics scripts.
        </Text>
        <Text variant="reading">
          Your browser also stores your sign-in session, your browser-only chat history, and
          preferences such as theme and sidebar state. Clearing this site&apos;s data removes them and
          signs you out.
        </Text>
      </>
    ),
  },
  {
    id: "google-data",
    heading: "4. Google user data & Limited Use",
    body: (
      <Text variant="reading">
        {brandName}&apos;s use and transfer of information received from Google APIs adheres to the
        Google API Services User Data Policy, including the Limited Use requirements. We request only
        the basic sign-in scopes (openid, email, and profile). We don&apos;t use Google user data for
        advertising or to train AI models, and we share it only with the service providers listed
        below, which we use to run {brandName}.
      </Text>
    ),
  },
  {
    id: "patient-information",
    heading: "5. Patient information & training",
    body: (
      <>
        <Text variant="reading">
          {brandName} is for learning, not medical decisions. Don&apos;t enter identifiable patient
          information, such as names, dates of birth, contact details, or medical record numbers.{" "}
          {brandName} doesn&apos;t remove identifiers for you, so anything you type is stored with that
          chat.
        </Text>
        <Text variant="reading">We don&apos;t use your chats to train AI models.</Text>
      </>
    ),
  },
  {
    id: "providers",
    heading: "6. Service providers",
    body: (
      <>
        <Text variant="reading">
          We use these providers to run {brandName}. They process data under their contractual
          confidentiality and security terms.
        </Text>
        <ul className="list-disc space-y-3 pl-5 marker:text-muted">
          <Text as="li" variant="reading">
            <span className="text-ink">Microsoft Azure</span> hosts chat.medeula.com and our backend,
            stores saved chats, profiles, and usage records, and runs the AI models that write answers
            and search our textbook index.
          </Text>
          <Text as="li" variant="reading">
            <span className="text-ink">Google</span> provides sign-in and hosts medeula.com on Firebase
            App Hosting.
          </Text>
          <Text as="li" variant="reading">
            <span className="text-ink">Web search.</span> When a question uses web search, our AI
            provider runs the search and returns the results as sources.
          </Text>
        </ul>
      </>
    ),
  },
  {
    id: "retention-and-deletion",
    heading: "7. Retention & deletion",
    body: (
      <>
        <Text variant="reading">
          Saved chats stay in your account until you delete them. You can delete a single chat, or use
          Clear history in the sidebar to delete all saved chats from your account and this browser.
          Browser-only history stays on your device until you clear it.
        </Text>
        <Text variant="reading">
          To delete your account data, including your email address, profile, and usage records, email{" "}
          {contactLink} from your registered address. We&apos;ll complete the deletion promptly.
        </Text>
      </>
    ),
  },
  {
    id: "security",
    heading: "8. Security",
    body: (
      <Text variant="reading">
        Traffic between your browser and medeula.com, chat.medeula.com, and our backend is encrypted
        with HTTPS/TLS. Saved chats are returned only to their owner and to members of the group room
        they belong to. Our analytics store a salted, one-way hash of your Google account ID instead of
        the ID itself. No online service can be guaranteed completely secure, and we will notify you of
        a breach affecting your data as required by law.
      </Text>
    ),
  },
  {
    id: "changes-and-contact",
    heading: "9. Changes & contact",
    body: (
      <Text variant="reading">
        We may update this policy as {brandName} changes. Material changes will be reflected here with
        a new effective date. For privacy questions or requests to see, correct, or delete your data,
        email {contactLink}.
      </Text>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      kicker="Privacy"
      title="Privacy Policy"
      summary="What Medeula collects when you sign in, chat, and give feedback, and the choices you have."
      effective={{ label: "December 25, 2026", iso: "2026-12-25" }}
      sections={sections}
    />
  );
}
