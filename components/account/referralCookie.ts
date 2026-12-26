import { REFERRAL_COOKIE_NAME, referralCodeSchema } from "@/lib/contracts/onboarding";

/** The waiting referral code, or null. */
export function readReferralCode(): string | null {
  const match = document.cookie.match(new RegExp(`(?:^|; )${REFERRAL_COOKIE_NAME}=([^;]*)`));
  const parsed = referralCodeSchema.safeParse(match?.[1] ?? "");
  return parsed.success ? parsed.data : null;
}

/** Drops the code once onboarding has used it. */
export function clearReferralCode() {
  document.cookie = `${REFERRAL_COOKIE_NAME}=; Max-Age=0; Path=/; SameSite=Lax`;
}
