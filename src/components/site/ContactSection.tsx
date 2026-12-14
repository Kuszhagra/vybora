import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Instagram, Mail, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { CONTACT } from "@/lib/content";
import { submitEnquiry } from "@/lib/enquiry.functions";
import { enquirySchema, INTERESTS, PROJECT_TYPES } from "@/lib/enquiry.schema";

import { Panel } from "./sections";

const field =
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";
const label = "mb-2 block text-[0.7rem] font-bold tracking-[0.1em] text-foreground/80 uppercase";

export function ContactSection({ defaultInterest, asPageTitle }: { defaultInterest?: string; asPageTitle?: boolean }) {
  const send = useServerFn(submitEnquiry);
  const [error, setError] = useState("");
  const mutation = useMutation({ mutationFn: send });
  const Title = asPageTitle ? "h1" : "h2";
  const initialInterest = INTERESTS.find((i) => i === defaultInterest) ?? "";

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mutation.isPending) return;
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "");
    const parsed = enquirySchema.safeParse({
      interest: get("interest"),
      name: get("name"),
      email: get("email"),
      organisation: get("organisation"),
      projectType: get("projectType"),
      message: get("message"),
      trap: get("website"),
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form and try again.");
      return;
    }
    setError("");
    mutation.mutate(
      { data: parsed.data },
      {
        onSuccess: (res) => {
          if (!res.ok) setError("We couldn't send your enquiry. Please try again or email us directly.");
        },
        onError: () => setError("We couldn't send your enquiry. Please try again or email us directly."),
      },
    );
  }

  const sent = mutation.isSuccess && mutation.data.ok;

  return (
    <Panel id="contact">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="eyebrow">Get in touch</p>
          <Title className="heading-display mt-4 text-5xl sm:text-6xl">
            Let's <span className="text-gradient-brand">talk.</span>
          </Title>
          <p className="mt-4 font-display text-lg font-bold uppercase italic">
            Let's create your next big connection.
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            Tell us what you're building, launching or imagining. Whether you're a brand looking to
            activate campuses, a creator seeking collaborations or a student wanting to join our
            network, we'd love to hear from you.
          </p>
          <ul className="mt-8 space-y-4">
            <li className="flex items-center gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-brand-glow">
                <Mail className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[0.65rem] tracking-[0.16em] text-muted-foreground uppercase">Email</p>
                <a href={`mailto:${CONTACT.email}`} className="text-sm hover:text-brand-glow">{CONTACT.email}</a>
              </div>
            </li>
            <li className="flex items-center gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-brand-glow">
                <Phone className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[0.65rem] tracking-[0.16em] text-muted-foreground uppercase">Phone</p>
                <a href={CONTACT.phoneHref} className="text-sm hover:text-brand-glow">{CONTACT.phoneLabel}</a>
              </div>
            </li>
          </ul>
          <div className="mt-8 flex items-center gap-3 border-t border-border pt-6">
            <span className="text-[0.65rem] tracking-[0.16em] text-muted-foreground uppercase">Follow us</span>
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="VYBORA on Instagram"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border hover:bg-secondary"
            >
              <Instagram className="size-4" />
            </a>
          </div>
        </div>

        {sent ? (
          <div role="status" className="flex flex-col items-start justify-center rounded-2xl border border-border bg-background p-8 sm:p-10">
            <CheckCircle2 className="size-10 text-brand-glow" />
            <h3 className="heading-display mt-5 text-3xl">Enquiry sent.</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Thank you — we've received your message and will be in touch.
            </p>
            <button
              type="button"
              onClick={() => mutation.reset()}
              className="mt-6 text-sm font-semibold text-brand-glow hover:text-foreground"
            >
              Send another enquiry
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="grid gap-5 rounded-2xl border border-border bg-background p-6 sm:grid-cols-2 sm:p-8">
            <div className="sm:col-span-2">
              <label htmlFor="enq-interest" className={label}>I'm interested as a *</label>
              <select id="enq-interest" name="interest" required defaultValue={initialInterest} className={field}>
                <option value="" disabled>Select one</option>
                {INTERESTS.map((i) => (
                  <option key={i} value={i}>{i}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="enq-name" className={label}>Your name *</label>
              <input id="enq-name" name="name" required maxLength={100} autoComplete="name" placeholder="Enter your name" className={field} />
            </div>
            <div>
              <label htmlFor="enq-email" className={label}>Email address *</label>
              <input id="enq-email" name="email" type="email" required maxLength={255} autoComplete="email" placeholder="you@example.com" className={field} />
            </div>
            <div>
              <label htmlFor="enq-org" className={label}>Brand / creator handle / college</label>
              <input id="enq-org" name="organisation" maxLength={150} placeholder="Tell us who you represent" className={field} />
            </div>
            <div>
              <label htmlFor="enq-type" className={label}>Project type</label>
              <select id="enq-type" name="projectType" defaultValue="" className={field}>
                <option value="">Select project type</option>
                {PROJECT_TYPES.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="enq-message" className={label}>Tell us a little about your idea</label>
              <textarea id="enq-message" name="message" rows={5} maxLength={3000} placeholder="What would you like to create with VYBORA?" className={field} />
            </div>
            <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
              <label htmlFor="enq-website">Website</label>
              <input id="enq-website" name="website" tabIndex={-1} autoComplete="off" />
            </div>
            {error ? (
              <p role="alert" className="text-sm text-destructive sm:col-span-2">{error}</p>
            ) : null}
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={mutation.isPending}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold tracking-wide text-primary-foreground uppercase transition-transform hover:scale-[1.03] disabled:opacity-60 disabled:hover:scale-100"
              >
                {mutation.isPending ? "Sending…" : "Send enquiry"} <Send className="size-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </Panel>
  );
}
