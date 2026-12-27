import type { Metadata } from "next";
import { SectionHeading } from "../components/ui";
import { documents } from "../lib/documents";

export const metadata: Metadata = {
  title: "Project documents",
  description: "Reports and backlog of the NeuralID senior design project at TED University.",
};

export default function DocumentsPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 pb-24 pt-16">
      <SectionHeading eyebrow="CMPE 492" title="Project documents" as="h1">
        Reports of the NeuralID senior design project, Fall 2026–2027.
      </SectionHeading>
      <ul className="mt-10 divide-y divide-white/10 rounded-2xl border border-white/10">
        {documents.map((d) => (
          <li key={d.title} className="flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold">{d.title}</h2>
              <p className="mt-1 text-sm text-white/60">{d.note}</p>
            </div>
            {d.href ? (
              <a
                href={d.href}
                aria-label={`Open ${d.title} (PDF)`}
                className="shrink-0 rounded-xl border border-white/15 px-4 py-2 text-center text-sm text-white/90 transition hover:border-white/30 hover:bg-white/5"
              >
                Open PDF
              </a>
            ) : (
              <span className="shrink-0 text-sm text-white/45">Not yet available</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
