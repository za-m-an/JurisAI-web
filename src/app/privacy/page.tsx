import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Juris AI",
  description:
    "How Juris AI handles account records, uploaded documents, Copilot consultations, and cookies.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto py-12 sm:py-16 space-y-10">
      <header className="space-y-4 border-b border-[var(--line)] pb-8">
        <span className="eyebrow">Legal &amp; Data Handling</span>
        <h1 className="page-title text-[var(--text)]">Privacy Policy</h1>
        <p className="text-xs font-mono text-[var(--text-muted)]">
          Last updated: 20 December 2026
        </p>
        <div className="border border-[var(--line-strong)] bg-[var(--surface)] p-4 rounded-[2px] text-xs text-[var(--text-secondary)] leading-relaxed">
          Draft policy notice: This privacy notice describes current platform data handling and is provided in draft form for owner and qualified legal counsel review.
        </div>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-normal text-[var(--text)]">1. Information We Collect</h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          Juris AI collects only the information needed to operate your authenticated workspace and generate contract analysis outputs:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[var(--text-secondary)] leading-relaxed">
          <li>
            <strong className="text-[var(--text)]">Account records:</strong> full name, email address, bcrypt-hashed password, account type (common or business), organisation name (if provided), preferred jurisdiction (BD, US, or EU), language preference, optional profile avatar image, and two-factor authentication metadata if enabled.
          </li>
          <li>
            <strong className="text-[var(--text)]">Uploaded and pasted documents:</strong> PDF, DOCX, and TXT files (up to 4 MB) or pasted contract text submitted to Document Analyzer or Legal Copilot. Raw uploaded file bytes are parsed in volatile server memory to extract text and compute a SHA-256 integrity hash, and raw file binaries are discarded immediately after text extraction. Our database stores document metadata (title or filename, byte size, MIME type, SHA-256 hash, reference code) and the generated structured risk findings and memorandum output.
          </li>
          <li>
            <strong className="text-[var(--text)]">Copilot consultations:</strong> your prompts, linked analysis context, AI-generated responses, and statutory references stored in your private conversation archive.
          </li>
          <li>
            <strong className="text-[var(--text)]">Security and operational logs:</strong> IP address, user-agent string, rate-limit counters, active session identifiers, and audit log events (such as sign-in, sign-out, password updates, analysis execution, and record deletion).
          </li>
        </ul>
      </section>

      <section className="border-t border-[var(--line)] pt-8 space-y-3">
        <h2 className="text-xl font-normal text-[var(--text)]">2. AI Providers &amp; Document Processing</h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          Extracted document text (with optional light PII masking for email addresses, phone numbers, and long numeric identifiers when enabled) and Copilot prompts are transmitted over TLS to the Juris AI retrieval service and configured third-party inference providers (which may include OpenAI, Anthropic, Google Gemini, DeepSeek, or OpenRouter depending on active platform configuration) solely to generate statutory analysis and responses for your session.
        </p>
      </section>

      <section className="border-t border-[var(--line)] pt-8 space-y-3">
        <h2 className="text-xl font-normal text-[var(--text)]">3. Model Training Statement</h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          Juris AI does not use your uploaded contracts, pasted text, or Copilot conversations to train or fine-tune its own models. Requests sent to third-party inference providers are transmitted as commercial API inference calls rather than consumer training submissions, subject to the active API provider&apos;s commercial API data-processing terms.
        </p>
      </section>

      <section className="border-t border-[var(--line)] pt-8 space-y-3">
        <h2 className="text-xl font-normal text-[var(--text)]">4. Retention &amp; Deletion</h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          Raw uploaded document files are discarded in memory immediately after text extraction. Account profile data, generated analysis reports, and Copilot consultation threads remain in your workspace while your account is active so you can revisit your history. You may delete individual analysis reports or conversations at any time, or permanently delete your entire account from{" "}
          <Link href="/settings/security" className="text-[var(--olive)] hover:underline">
            Settings &gt; Security
          </Link>
          , which cascades deletion across your analyses, conversations, messages, and sessions and scrubs your user reference from audit logs.
        </p>
      </section>

      <section className="border-t border-[var(--line)] pt-8 space-y-3">
        <h2 className="text-xl font-normal text-[var(--text)]">5. Cookies &amp; Local Storage</h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          Juris AI uses strictly necessary authentication cookies (<code className="font-mono text-xs px-1.5 py-0.5 bg-[var(--surface)] border border-[var(--line)] text-[var(--olive)]">juris_session</code>, HttpOnly, Secure, SameSite=Lax, 7-day expiry) to maintain signed-in sessions, and browser <code className="font-mono text-xs px-1.5 py-0.5 bg-[var(--surface)] border border-[var(--line)] text-[var(--olive)]">localStorage</code> (<code className="font-mono text-xs px-1.5 py-0.5 bg-[var(--surface)] border border-[var(--line)] text-[var(--olive)]">juris-theme</code>) to remember your Light, Dark, or System display preference. No third-party advertising or cross-site tracking cookies are used.
        </p>
      </section>

      <section className="border-t border-[var(--line)] pt-8 space-y-3">
        <h2 className="text-xl font-normal text-[var(--text)]">6. Your Rights &amp; Controls</h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          You can review and update your profile details in Settings, revoke active sessions, delete individual analyses or chat threads, export memoranda to PDF, or permanently delete your account. For privacy inquiries or data requests, contact us using the address below.
        </p>
      </section>

      <section className="border-t border-[var(--line)] pt-8 space-y-3">
        <h2 className="text-xl font-normal text-[var(--text)]">7. Contact &amp; Governing Law</h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          Privacy contact: <span className="font-mono text-[var(--text)]">privacy@jurisai.consulting</span> (Owner to confirm final monitored mailbox).
        </p>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          Governing law and forum: [Governing Law and Venue Pending Owner Confirmation, e.g., Laws of the People&apos;s Republic of Bangladesh / Courts of Dhaka].
        </p>
      </section>

      <footer className="border-t border-[var(--line)] pt-6 flex flex-wrap gap-4 text-xs text-[var(--text-muted)]">
        <Link href="/terms" className="hover:text-[var(--olive)] hover:underline">
          Terms of Service
        </Link>
        <Link href="/disclaimer" className="hover:text-[var(--olive)] hover:underline">
          Legal Disclaimer
        </Link>
        <Link href="/" className="hover:text-[var(--olive)] hover:underline">
          Return Home
        </Link>
      </footer>
    </div>
  );
}
