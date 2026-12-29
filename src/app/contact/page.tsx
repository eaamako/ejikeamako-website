import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { PageShell } from "@/components/page-shell";
import { EMAIL, EMAIL_TTU } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Request a CV or research portfolio, discuss a role, or get in touch about power systems research.",
};

export default function ContactPage() {
  return (
    <PageShell
      title="Contact"
      lead="Ask for my CV or research portfolio, tell me about a role, or start a conversation about research."
    >
      <div className="grid gap-14 md:grid-cols-[3fr_2fr]">
        <ContactForm />
        <div className="grid content-start gap-8">
          <div>
            <h2 className="mb-2 text-xl">Email</h2>
            <p>
              <a className="link" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
              <br />
              <a className="link" href={`mailto:${EMAIL_TTU}`}>
                {EMAIL_TTU}
              </a>
            </p>
          </div>
          <div>
            <h2 className="mb-2 text-xl">Smart Grid Lab</h2>
            <address className="not-italic">
              Center for Energy Systems Research (CESR)
              <br />
              Clement Hall, Room 103
              <br />
              Tennessee Technological University
              <br />
              Cookeville, TN 38505, USA
            </address>
          </div>
          <div>
            <h2 className="mb-2 text-xl">Department</h2>
            <address className="not-italic">
              Electrical and Computer Engineering
              <br />
              Tennessee Technological University
              <br />
              1 William L. Jones Drive
              <br />
              Cookeville, TN 38505, USA
            </address>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
