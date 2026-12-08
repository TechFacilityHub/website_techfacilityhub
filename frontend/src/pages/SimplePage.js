import { SITE } from "../data/content";

const CONTENT = {
  privacy: {
    title: "Privacy Policy",
    body: [
      `${SITE.legalName} ("TF-HUB", "we") respects your privacy. This page summarizes how we handle information submitted through this website.`,
      "Demo enquiries submitted through our forms are used solely to contact you about TF-HUB products and services. We do not sell or share your personal information with third parties for marketing purposes.",
      "Platform data entered into the TF-HUB application by customer organizations remains the property of that organization and is managed under secure data practices, including encrypted storage and role-based access control.",
      "For any privacy questions or data requests, contact us at " + SITE.email + ".",
    ],
  },
  terms: {
    title: "Terms & Conditions",
    body: [
      `Welcome to the ${SITE.legalName} website. By using this website you agree to these terms.`,
      "The content on this website — including product descriptions, module information and brand assets — is the property of TF-HUB and may not be reproduced without written permission.",
      "Product features described as Available reflect the current TF-HUB platform. Items marked Coming Soon or Planned are on our product roadmap and may change before release.",
      "Information submitted through demo or contact forms may be used by our team to respond to your enquiry. For questions about these terms, contact us at " + SITE.email + ".",
    ],
  },
};

export default function SimplePage({ kind }) {
  const c = CONTENT[kind] || CONTENT.privacy;
  return (
    <main className="pt-28 lg:pt-36 pb-20">
      <div className="container-x max-w-3xl">
        <h1 className="font-display font-extrabold tracking-tight text-slate-900 text-4xl" data-testid={`page-${kind}-title`}>
          {c.title}
        </h1>
        <div className="mt-8 space-y-5">
          {c.body.map((p, i) => (
            <p key={i} className="text-base text-slate-600 leading-relaxed">{p}</p>
          ))}
        </div>
        <p className="mt-10 text-xs text-slate-400">Last updated: 2026 · {SITE.legalName}</p>
      </div>
    </main>
  );
}
