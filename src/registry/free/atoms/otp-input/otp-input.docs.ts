import type { ComponentDocs } from "@/core/domain/component-docs";

export const otpInputDocs: ComponentDocs = {
  whenToUse: [
    "Codes sent by message or created by an authenticator app.",
    "Confirming an email or a sign-in.",
  ],
  whenNotToUse: [
    { text: "Codes with letters. It keeps digits only.", instead: "input" },
    { text: "Passwords or card numbers.", instead: "input" },
  ],
  usage: `"use client";

import { OtpInput } from "@/components/nuklo/otp-input";

export function VerifyCode({ verify }: { verify: (code: string) => void }) {
  return <OtpInput aria-label="Verification code" onComplete={verify} />;
}`,
  keyboard: [
    { keys: ["0", "–", "9"], action: "Writes the next digit." },
    { keys: ["Backspace"], action: "Deletes the last digit." },
    { keys: ["Ctrl", "V"], action: "Pastes the whole code. Spaces and hyphens are removed." },
  ],
  accessibility: [
    "It is one text field under the boxes, so it is read as one code, not as six fields.",
    "`aria-label` is required.",
  ],
  motion: ["The cursor blinks in the current box. With reduced motion it stays still."],
  responsive: ["Six boxes take 280 px, so they fit any phone. Phones show the number keyboard."],
  performance: ["One real input, however many boxes it shows."],
  forAgents: [
    "`onComplete` runs when the last digit is written, and again if the code changes. Ignore it while you are checking.",
    "Phones offer the code from the message by themselves. Do not turn `autoComplete` off.",
    "Check the code on the server and limit the attempts.",
  ],
  related: ["input", "form-field"],
  props: {
    length: "Number of digits.",
    onComplete: "Runs with the code when every digit is there.",
    onValueChange: "Runs with the digits so far.",
  },
};
