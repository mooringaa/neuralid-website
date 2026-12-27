// Central place for site-wide settings. Edit these instead of hunting through pages.
export const site = {
  name: "NeuralID",
  tagline: "Behavioral identity verification",
  description:
    "NeuralID checks whether the person at the keyboard is the account owner by comparing typing, mouse and attention behavior with a personal profile.",
  // Set NEXT_PUBLIC_SITE_URL in your hosting provider (e.g. https://neuralid.app).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // Leave empty to hide the email link in the footer and contact section.
  contactEmail: "",
  liveUrl: "https://neuralid.onrender.com",
  repositoryUrl: "https://github.com/elfcetin/neuralid",
  team: ["Elif Çetin", "İlhan Yusuf Güneş", "Onur Kaya", "Zümra Gönder"],
  supervisor: "Mehmet Evren Coşkun",
};

export const navLinks = [
  { href: "/#tests", label: "Tests" },
  { href: "/#how", label: "How it works" },
  { href: "/#privacy", label: "Privacy" },
  { href: "/#team", label: "Team" },
  { href: "/documents", label: "Documents" },
];
