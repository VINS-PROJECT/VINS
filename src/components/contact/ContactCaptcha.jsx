"use client";

import { useState } from "react";
import { Turnstile } from "@marsidev/react-turnstile";
import { ShieldCheck } from "lucide-react";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

const widgetOptions = {
  theme: "light",
  size: "flexible",
  action: "contact",
  refreshExpired: "auto",
  refreshTimeout: "auto",
  responseField: false,
};

export default function ContactCaptcha({ widgetRef, onVerify }) {
  const [issue, setIssue] = useState("");

  function handleSuccess(token) {
    setIssue("");
    onVerify(token);
  }

  function handleFailure(message) {
    onVerify("");
    setIssue(message);
  }

  return (
    <div className="min-w-0 space-y-3">
      <div className="flex items-center gap-2">
        <ShieldCheck
          size={17}
          strokeWidth={1.75}
          aria-hidden="true"
          className="shrink-0 text-muted"
        />
        <p className="text-sm font-medium text-foreground">
          Security verification
        </p>
      </div>

      {SITE_KEY ? (
        <Turnstile
          ref={widgetRef}
          siteKey={SITE_KEY}
          options={widgetOptions}
          onSuccess={handleSuccess}
          onExpire={() =>
            handleFailure("Verification expired. Please wait for a new verification.")
          }
          onError={() =>
            handleFailure("Verification could not be completed. Please wait or reload this page.")
          }
          onTimeout={() =>
            handleFailure("Verification timed out. Please try again.")
          }
          onUnsupported={() =>
            handleFailure("Your browser does not support this verification. Please use the direct contact email.")
          }
          scriptOptions={{
            onError: () =>
              handleFailure("Security verification could not load. Please reload this page or use the direct contact email."),
          }}
        />
      ) : (
        <p role="alert" className="text-sm text-muted">
          Security verification is currently unavailable. Please use the direct contact email.
        </p>
      )}

      <div role="status" aria-live="polite" aria-atomic="true">
        {issue && <p className="text-xs leading-relaxed text-muted">{issue}</p>}
      </div>

      <p className="text-xs leading-relaxed text-muted">
        Protected by Cloudflare Turnstile to prevent spam and automated submissions.
      </p>
    </div>
  );
}
