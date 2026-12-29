import type { ComponentMeta } from "@/core/domain/component-meta";

export const otpInputMeta: ComponentMeta = {
  name: "otp-input",
  title: "OTP input",
  description: "Verification code boxes that accept paste and autofill.",
  level: "atom",
  category: "forms",
  tier: "free",
  dependencies: [],
  registryDependencies: [],
  extraTokens: ["core"],
};
