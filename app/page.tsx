import { ButtonLink, Card, SectionHeading } from "./components/ui";
import { site } from "./lib/site";

const segments = [
  { name: "Login", what: "Typing rhythm of the username and password." },
  { name: "Paragraph typing", what: "Key hold times, transitions between letters and typing errors." },
  { name: "Digit code", what: "Rhythm of short number entries and corrections." },
  { name: "Target clicking", what: "Speed and path of the pointer between targets." },
  { name: "Slider", what: "Overshooting, corrections and final adjustment." },
  { name: "Line tracing", what: "Accuracy and steadiness while following a line." },
  { name: "Stroop task", what: "Reaction times and mistakes when word and color conflict. Participants can skip it." },
];

const steps = [
  { title: "Enroll", desc: "The first five complete sessions build a personal profile." },
  { title: "Compare", desc: "Each later session is compared with the profile, test by test." },
  { title: "Score", desc: "A risk engine combines the differences into a score from 0 to 1000." },
  { title: "Decide", desc: "The session is allowed, sent to a further check or blocked, with readable reasons." },
];

const faqs = [
  {
    q: "Does it replace the password?",
    a: "No. It adds a second check of who is typing, so a stolen password alone is less useful.",
  },
  {
    q: "How accurate is it?",
    a: "We do not claim an accuracy figure. The pilot is small, and its results are discussed in the final report.",
  },
  {
    q: "What do I need to take part?",
    a: "A computer with a keyboard and a mouse or trackpad. Phones and tablets are not supported. Do not use a real password.",
  },
];

export default function Home() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-16 md:pt-24">
        <p className="text-sm text-white/60">Senior design project · TED University</p>
        <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight text-balance md:text-6xl">
          The right password does not prove the right person.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/65">{site.description}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={site.liveUrl}>Open the live system</ButtonLink>
          <ButtonLink href="/documents" variant="secondary">
            Read the reports
          </ButtonLink>
        </div>
        <p className="mt-4 text-sm text-white/50">The live system can take about a minute to wake up.</p>
      </section>

      <section id="tests" className="mx-auto max-w-6xl px-4 py-16">
        <SectionHeading eyebrow="Measured behavior" title="Login and six short tests">
          Everything runs in a standard browser. No extra hardware, camera or microphone is needed.
        </SectionHeading>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {segments.map((s) => (
            <Card key={s.name} title={s.name}>
              {s.what}
            </Card>
          ))}
        </div>
      </section>

      <section id="how" className="mx-auto max-w-6xl px-4 py-16">
        <SectionHeading eyebrow="How it works" title="From five sessions to a decision" />
        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="font-mono text-sm text-emerald-300">{i + 1}</div>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{s.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="privacy" className="mx-auto max-w-6xl px-4 py-16">
        <SectionHeading eyebrow="Privacy" title="What is stored" />
        <ul className="mt-8 max-w-3xl list-disc space-y-3 pl-5 text-white/70">
          <li>Participants join with a code instead of their name.</li>
          <li>Passwords are stored only as a hash.</li>
          <li>Key timing, mouse movement, screen size and input device are recorded.</li>
          <li>The keys typed in the paragraph and digit code tests are recorded, because errors are measured from them.</li>
        </ul>
      </section>

      <section id="faq" className="mx-auto max-w-6xl px-4 py-16">
        <SectionHeading eyebrow="Questions" title="Before you try it" />
        <dl className="mt-8 grid gap-8 md:grid-cols-3">
          {faqs.map((f) => (
            <div key={f.q}>
              <dt className="font-semibold">{f.q}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-white/60">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="team" className="mx-auto max-w-6xl px-4 pb-24 pt-16">
        <SectionHeading eyebrow="Team" title="Group 7" />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {site.team.map((name) => (
            <li key={name} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 font-medium">
              {name}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-white/60">Supervisor: {site.supervisor}</p>
        <p className="mt-2 text-sm">
          <a href={site.repositoryUrl} className="text-emerald-300 hover:text-emerald-200">
            Source code on GitHub
          </a>
        </p>
      </section>
    </>
  );
}
