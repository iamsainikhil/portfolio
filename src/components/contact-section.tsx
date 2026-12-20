import { Mail } from "lucide-react";
import { BookCallButton } from "@/components/book-call-button";
import { ContactForm } from "@/components/contact-form";
import { MotionReveal } from "@/components/motion-reveal";
import { buttonVariants } from "@/components/ui/button";
import { SITE } from "@/lib/site";

/** Closing call to action: booking, email, and the contact form.
 * Shared by the home and resume pages; `id` is set where an anchor
 * is needed (home's `/#contact` link). */
export function ContactSection({ id }: { id?: string }) {
  return (
    <section
      id={id}
      className="relative overflow-hidden bg-terracotta text-bone"
    >
      <div
        className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-bone/20"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-44 left-20 h-96 w-96 rounded-full border border-bone/10"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-6 pb-20 pt-16 lg:grid-cols-[1.1fr_.9fr] lg:px-10 lg:pb-24 lg:pt-20">
        <MotionReveal>
          <div className="relative z-10 max-w-2xl">
            <div className="mb-6 font-mono text-xs uppercase tracking-[.18em] text-bone/70">
              Let’s work together
            </div>
            <h2 className="font-display text-6xl font-bold leading-[.9] tracking-[-.065em] sm:text-8xl">
              Let’s build
              <br />
              something{" "}
              <span className="font-display text-sand">useful.</span>
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-8 text-bone/75">
              Open to senior/staff software engineering roles and thoughtful
              collaborations.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <BookCallButton />
              <a
                href={`mailto:${SITE.email}`}
                aria-label={`Email ${SITE.name} at ${SITE.email}`}
                title="Email me"
                data-cursor="Email me"
                data-cursor-accent="#EFD9A7"
                className={buttonVariants({
                  variant: "outline",
                  size: "icon",
                  className:
                    "size-12 shrink-0 rounded-full border-bone/40 bg-transparent text-bone transition hover:border-bone hover:bg-bone/10 hover:text-bone",
                })}
              >
                <Mail className="size-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.15}>
          <div className="relative z-10 rounded-[2rem] bg-paper p-7 text-ink shadow-xl dark:shadow-[0_18px_45px_rgba(0,0,0,0.5)] lg:p-9">
            <div className="mb-6 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
              Start a conversation
            </div>
            <ContactForm />
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
