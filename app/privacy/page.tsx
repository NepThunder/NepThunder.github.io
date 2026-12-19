import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Tek Narayan Chaudhary",
  description: "How this portfolio site handles visitor data.",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
      <a href="/" className="text-sm font-black text-brand">
        Back to home
      </a>
      <h1 className="font-display mt-6 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        Privacy Policy
      </h1>
      <p className="mt-3 text-sm font-semibold text-muted">Last updated 19 December 2026</p>

      <div className="mt-10 space-y-8 leading-8 text-muted">
        <section>
          <h2 className="font-display text-2xl font-bold text-ink">What this site is</h2>
          <p className="mt-2">
            This is a personal portfolio. There are no accounts, no sign-ups, no analytics, and no
            advertising or tracking cookies.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-bold text-ink">Stored on your device</h2>
          <p className="mt-2">
            Your light or dark theme choice and your cookie consent choice are saved in your
            browser&apos;s local storage so the site remembers them on your next visit. Nothing
            else is stored, and clearing your browser site data removes both.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-bold text-ink">Location and weather</h2>
          <p className="mt-2">
            If you accept the consent banner, the interactive phone may look up your approximate
            city from your IP address using ipwho.is, then fetch local weather from Open-Meteo
            using those coordinates. If you decline, neither call is made and the phone shows a
            default city. Your IP address is visible to those services when the calls happen,
            under their own privacy policies.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-bold text-ink">Interactive phone</h2>
          <p className="mt-2">
            The phone prototype runs entirely in your browser. Camera access is requested through
            your browser&apos;s permission prompt, and photos or videos you capture or pick stay
            on your device, in page memory only, until you refresh. Nothing is uploaded. If you
            type an address into the prototype Browser, that address is sent to Microlink to
            fetch a page preview.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-bold text-ink">Hosting</h2>
          <p className="mt-2">
            The site is hosted on GitHub Pages. GitHub may log IP addresses of visitors for
            security purposes, under GitHub&apos;s privacy statement.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-bold text-ink">Contact</h2>
          <p className="mt-2">
            Questions about this policy:{" "}
            <a href="mailto:tekchau21@gmail.com" className="font-black text-brand">
              tekchau21@gmail.com
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
