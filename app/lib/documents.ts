// Project deliverables. To publish a report, put its PDF in public/documents and set href.
export type ProjectDocument = { title: string; note: string; href?: string };

export const documents: ProjectDocument[] = [
  {
    title: "Final Report",
    note: "Final design, test results, pilot and comparison on public data. Version of 30 December 2026.",
    href: "/documents/neuralid-final-report.pdf",
  },
  {
    title: "TODO / Backlog",
    note: "Finished, open and planned work. Version of 30 December 2026.",
    href: "/documents/neuralid-backlog.pdf",
  },
  {
    title: "Test Plan Report",
    note: "39 planned test cases, written for the earlier version of the system.",
    href: "/documents/neuralid-test-plan.pdf",
  },
  {
    title: "Low-Level Design Report, version 2",
    note: "Revised design of the earlier version of the system.",
    href: "/documents/neuralid-low-level-design-v2.pdf",
  },
  {
    title: "Low-Level Design Report, version 1",
    note: "First version of the detailed design.",
    href: "/documents/neuralid-low-level-design-v1.pdf",
  },
];
