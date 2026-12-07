import type { Metadata } from "next"
import {
  BookOpenIcon,
  CircleCheckIcon,
  ClipboardListIcon,
  ClockIcon,
  DownloadIcon,
  FileTextIcon,
  GlobeIcon,
  MailIcon,
  ShieldCheckIcon,
} from "lucide-react"

import { CtaBanner } from "@/components/journal-blocks"
import { Container, PageHeader, SectionHeading } from "@/components/page-header"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { site } from "@/content/site"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Author Guidelines",
  description:
    "Detailed author guidelines, 15% plagiarism policy, Open Access publishing model, and manuscript template for NJPAP.",
}

const files = [
  {
    title: "Author Guidelines (PDF)",
    text: "Downloadable summary of formatting, referencing, figures, and ethical requirements.",
    href: site.downloads.guidelines,
  },
  {
    title: "Manuscript Template",
    text: "Official NJPAP Word / LaTeX template for preparing your manuscript.",
    href: site.downloads.template,
  },
]

export default function AuthorGuidelinesPage() {
  return (
    <>
      <PageHeader
        eyebrow="For authors"
        title="Author Guidelines"
        description={site.guidelines.intro}
      />

      <Container className="space-y-16 py-16">
        {/* Key policy badges / summary cards */}
        <section className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border bg-brand-soft p-6">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-navy uppercase">
                <ShieldCheckIcon className="size-5 text-primary" aria-hidden />
                Plagiarism Policy
              </span>
              <Badge className="h-6 px-2.5">
                Max {site.plagiarism.maxSimilarity} similarity
              </Badge>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {site.plagiarism.summary}
            </p>
            <ul className="mt-4 space-y-2.5">
              {site.plagiarism.rules.map((rule) => (
                <li
                  key={rule}
                  className="flex gap-2.5 text-sm text-muted-foreground"
                >
                  <CircleCheckIcon
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden
                  />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border bg-brand-soft p-6">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-navy uppercase">
                <GlobeIcon className="size-5 text-primary" aria-hidden />
                Publishing Model
              </span>
              <Badge variant="secondary" className="h-6 px-2.5 text-navy">
                {site.publishingModel.name}
              </Badge>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {site.publishingModel.summary}
            </p>
            <ul className="mt-4 space-y-2.5">
              {site.publishingModel.details.map((detail) => (
                <li
                  key={detail}
                  className="flex gap-2.5 text-sm text-muted-foreground"
                >
                  <CircleCheckIcon
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Detailed Manuscript Preparation Guidelines */}
        <section>
          <SectionHeading
            icon={ClipboardListIcon}
            title="Manuscript Preparation Guidelines"
          />
          <div className="grid gap-5 lg:grid-cols-2">
            {site.guidelines.sections.map((section) => (
              <div
                key={section.title}
                className="rounded-2xl border bg-card p-6"
              >
                <h3 className="text-lg font-semibold text-navy uppercase">
                  {section.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {section.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                        aria-hidden
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Template & Document Downloads */}
        <section>
          <SectionHeading icon={BookOpenIcon} title="Templates & Downloads" />
          <div className="grid gap-5 md:grid-cols-2">
            {files.map((file) => (
              <div
                key={file.title}
                className="flex flex-col rounded-2xl border bg-card p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-secondary text-primary">
                    <FileTextIcon className="size-6" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-navy uppercase">
                      {file.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {file.text}
                    </p>
                  </div>
                </div>
                <div className="mt-6">
                  {file.href ? (
                    <a
                      href={file.href}
                      download
                      className={cn(
                        buttonVariants({ size: "lg" }),
                        "h-10 px-4"
                      )}
                    >
                      <DownloadIcon data-icon="inline-start" />
                      Download
                    </a>
                  ) : (
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={cn(
                          buttonVariants({ variant: "secondary", size: "lg" }),
                          "pointer-events-none h-10 px-4 opacity-80"
                        )}
                        aria-disabled
                      >
                        <ClockIcon data-icon="inline-start" />
                        File upload pending
                      </span>
                      <a
                        href={`mailto:${site.contact.email}?subject=${encodeURIComponent(`Request for NJPAP ${file.title}`)}`}
                        className={cn(
                          buttonVariants({ variant: "outline", size: "lg" }),
                          "h-10 px-4"
                        )}
                      >
                        <MailIcon data-icon="inline-start" />
                        Request by email
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </Container>

      <CtaBanner />
    </>
  )
}
