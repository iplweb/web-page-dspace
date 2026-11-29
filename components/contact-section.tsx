"use client"

import { BookingLink } from "@/components/booking-link"
import { googleLanguage, useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import { Reveal } from "./scroll-animation"

export function ContactSection() {
  const { language } = useLanguage()
  const t = translations[language] ?? translations.en

  return (
    <section id="contact" className="border-t border-rule py-20 sm:py-28">
      <div className="container mx-auto px-4">
        <Reveal>
          <header className="max-w-2xl">
            <h2 className="text-3xl font-semibold text-ink sm:text-4xl">{t.contact.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-2">{t.contact.subtitle}</p>
          </header>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Contact details — plain hairline rows */}
          <Reveal className="lg:col-span-6">
            <p className="font-display text-xl font-medium text-ink">Michał Pasternak</p>
            <p className="mt-1 text-ink-muted">DSpace Specialist</p>

            <dl className="mt-8 border-t border-rule">
              <div className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[minmax(0,8rem)_minmax(0,1fr)] sm:gap-4">
                <dt className="label-mono pt-0.5 text-ink-muted">{t.contact.email}</dt>
                <dd>
                  <a href="mailto:m+dspace@iplweb.pl" className="link-quiet">
                    m+dspace@iplweb.pl
                  </a>
                </dd>
              </div>
              <div className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[minmax(0,8rem)_minmax(0,1fr)] sm:gap-4">
                <dt className="label-mono pt-0.5 text-ink-muted">{t.contact.phone}</dt>
                <dd>
                  <a href="tel:+48793668733" className="link-quiet [font-variant-numeric:tabular-nums]">
                    +48 793 66 87 33
                  </a>
                </dd>
              </div>
              <div className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[minmax(0,8rem)_minmax(0,1fr)] sm:gap-4">
                <dt className="label-mono pt-0.5 text-ink-muted">{t.contact.languages}</dt>
                <dd className="text-ink-2">{t.contact.languagesList}</dd>
              </div>
              <div className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[minmax(0,8rem)_minmax(0,1fr)] sm:gap-4">
                <dt className="label-mono pt-0.5 text-ink-muted">{t.contact.remote}</dt>
                <dd className="text-ink-2">{t.contact.remoteText}</dd>
              </div>
            </dl>
          </Reveal>

          {/* Booking card */}
          <Reveal className="lg:col-span-6">
            <div className="rounded-card border border-rule bg-card p-8">
              <h3 className="font-display text-xl font-medium text-ink">{t.contact.bookMeeting}</h3>
              <p className="mt-3 max-w-[55ch] leading-relaxed text-ink-2">{t.contact.bookMeetingDescription}</p>
              <BookingLink
                labels={{ title: t.contact.bookMeeting, language: googleLanguage(language) }}
                className="btn-cobalt mt-6 px-6 py-3 text-sm"
              >
                {t.contact.scheduleConsultation}
              </BookingLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
