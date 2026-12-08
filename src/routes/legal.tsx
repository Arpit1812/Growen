import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { GlowingSeparator } from "@/components/site/GlowingSeparator";

export const Route = createFileRoute("/legal")({
  head: () => ({
    meta: [
      { title: "Privacy Policy & Terms — Growen Revenue Infrastructure" },
      {
        name: "description",
        content:
          "How Growen collects, uses, stores, discloses, and protects personal information, plus the Terms & Conditions governing website access and services.",
      },
      { property: "og:url", content: "https://www.thegrowen.com/legal" },
      { property: "og:title", content: "Privacy Policy & Terms — Growen" },
      {
        property: "og:description",
        content:
          "Growen Privacy Policy and Terms & Conditions governing website use, assessments, audits, and engineering engagements.",
      },
      { name: "twitter:title", content: "Privacy Policy & Terms — Growen" },
      {
        name: "twitter:description",
        content:
          "Growen Privacy Policy and Terms & Conditions governing website use, assessments, audits, and engineering engagements.",
      },
      // Legal/privacy pages should not consume crawl budget or appear in results
      { name: "robots", content: "noindex, follow" },
    ],
    links: [{ rel: "canonical", href: "https://www.thegrowen.com/legal" }],
  }),
  component: Legal,
});

function Legal() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main>
        <section className="section-dark px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <p className="eyebrow text-oxblood-soft">Legal</p>
            <h1 className="mt-5 text-4xl leading-tight text-ink-foreground sm:text-5xl">
              Privacy Policy &amp; <span className="voice font-normal">Terms.</span>
            </h1>
            <p className="mt-4 text-sm text-ink-muted">Last updated: 09 December 2026</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#privacy"
                className="rounded-full border border-ink-border bg-ink-foreground/[0.04] px-4 py-2 font-display text-xs font-bold uppercase tracking-wider text-ink-foreground transition-colors hover:border-oxblood-soft"
              >
                Privacy Policy
              </a>
              <a
                href="#terms"
                className="rounded-full border border-ink-border bg-ink-foreground/[0.04] px-4 py-2 font-display text-xs font-bold uppercase tracking-wider text-ink-foreground transition-colors hover:border-oxblood-soft"
              >
                Terms &amp; Conditions
              </a>
            </div>
          </div>
        </section>

        {/* PRIVACY POLICY */}
        <section id="privacy" className="scroll-mt-28 bg-cream px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-4xl space-y-10 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <div className="border-b border-border pb-8">
              <p className="eyebrow text-oxblood">Privacy</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                Privacy Policy
              </h2>
              <p className="mt-2 text-xs font-medium text-muted-foreground">
                Last updated: 09 December 2026
              </p>
              <p className="mt-5">
                Growen (&ldquo;Growen&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or
                &ldquo;our&rdquo;) respects your privacy. This Privacy Policy explains how we
                collect, use, store, disclose and protect personal information when you visit{" "}
                <a
                  href="https://www.thegrowen.com"
                  className="text-foreground underline underline-offset-4 hover:text-oxblood"
                >
                  https://www.thegrowen.com
                </a>
                , contact us, use our assessments, book a meeting, purchase our services or
                otherwise interact with us.
              </p>
              <div className="mt-5 rounded-xl border border-border bg-card p-5 text-foreground">
                <strong>Important:</strong> This policy covers information Growen handles for its
                own business purposes. Where we process personal data on behalf of a client while
                delivering services, the relevant client agreement and Data Processing Agreement
                (&ldquo;DPA&rdquo;) will also apply.
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">1. Who we are</h3>
              <p>
                Growen is operated by ALERIX PRIVATE LIMITED, registered in India, with its
                registered address at: H NO B-5/68-OLD B-65 WEST SADAT PUR EXTN DELHI 110094.
              </p>
              <p>For privacy-related enquiries, contact:</p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>Privacy and Grievance Contact: Vasudev Toshniwal</li>
                <li>
                  Email:{" "}
                  <a
                    href="mailto:vasudev@thegrowen.com"
                    className="text-foreground underline underline-offset-4 hover:text-oxblood"
                  >
                    vasudev@thegrowen.com
                  </a>
                </li>
                <li>Postal address: H NO B-5/68-OLD B-65 WEST SADAT PUR EXTN DELHI 110094</li>
              </ul>
              <p>
                For the purposes of applicable data protection laws, Growen may act as a data
                controller for information collected through its website, marketing, enquiries,
                customer relationships and billing activities. For certain client engagements, Growen
                may act as a data processor or service provider, processing information on the
                client&apos;s documented instructions.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-display text-xl font-bold text-foreground">
                2. Information we collect
              </h3>
              <p>
                Depending on how you interact with us, we may collect the following categories of
                information:
              </p>
              <div>
                <h4 className="font-display text-base font-bold text-foreground">
                  Information you provide
                </h4>
                <ul className="mt-2 list-disc space-y-1.5 pl-5">
                  <li>Name, business email address, telephone number and job title.</li>
                  <li>
                    Company name, website, industry, company size and business information.
                  </li>
                  <li>
                    Information submitted through our contact forms, Free Revenue Assessment and
                    other website forms.
                  </li>
                  <li>
                    Information shared during discovery calls, meetings, emails and other
                    communications.
                  </li>
                  <li>Billing, invoicing and transaction information.</li>
                  <li>Information you provide when applying for a role or working with us.</li>
                </ul>
              </div>
              <div>
                <h4 className="font-display text-base font-bold text-foreground">
                  Information collected automatically
                </h4>
                <p className="mt-1">
                  When you visit our website, we or our service providers may collect:
                </p>
                <ul className="mt-2 list-disc space-y-1.5 pl-5">
                  <li>IP address and approximate location derived from it.</li>
                  <li>Browser, device and operating system information.</li>
                  <li>Website pages visited, referral sources and interactions.</li>
                  <li>
                    Cookie identifiers and similar online tracking information, subject to your
                    preferences and applicable law.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-display text-base font-bold text-foreground">
                  Information accessed during client engagements
                </h4>
                <p className="mt-1">
                  Depending on the agreed scope of work, we may be given access to business systems,
                  applications, databases, CRM platforms, product analytics, support platforms and
                  operational workflows.
                </p>
                <p className="mt-2">
                  Such access may expose us to personal information relating to a client&apos;s
                  employees, customers, users, prospects or other individuals.
                </p>
                <p className="mt-2">
                  We aim to limit access to information that is relevant and necessary for the
                  agreed engagement. The client remains responsible for determining the purposes and
                  lawful basis of its processing, except where Growen independently determines the
                  purposes and means of a particular processing activity.
                </p>
                <p className="mt-2">
                  Please do not submit sensitive personal information, medical records, payment card
                  information, government identification numbers, passwords or other confidential
                  personal information through general website forms or email. Any exceptional
                  access to sensitive or regulated information must be agreed separately and
                  supported by appropriate safeguards and contractual arrangements.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                3. How we use information
              </h3>
              <p>We may use personal information to:</p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>Respond to enquiries and communicate with prospective clients.</li>
                <li>Schedule discovery calls and manage bookings.</li>
                <li>Provide assessments, audits, consulting and implementation services.</li>
                <li>Prepare proposals, contracts, invoices and payment records.</li>
                <li>Deliver, support and improve our services.</li>
                <li>Maintain website functionality, security and performance.</li>
                <li>Understand website usage and improve user experience.</li>
                <li>Send relevant business communications and marketing where permitted.</li>
                <li>Meet legal, regulatory, accounting and contractual obligations.</li>
                <li>Establish, exercise or defend legal claims.</li>
              </ul>
              <p className="font-medium text-foreground">
                We do not sell personal information in exchange for money.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                4. Legal bases for processing
              </h3>
              <p>
                Where the GDPR or UK GDPR applies, we process personal data on one or more of the
                following legal bases, as applicable:
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <strong className="text-foreground">Contract:</strong> where processing is
                  necessary to enter into or perform a contract with you.
                </li>
                <li>
                  <strong className="text-foreground">Legitimate interests:</strong> where
                  processing is necessary for legitimate business purposes, provided those interests
                  are not overridden by your rights and freedoms.
                </li>
                <li>
                  <strong className="text-foreground">Consent:</strong> where you have given
                  consent, including where required for non-essential cookies or certain marketing
                  activities.
                </li>
                <li>
                  <strong className="text-foreground">Legal obligation:</strong> where processing
                  is necessary to comply with applicable law.
                </li>
              </ul>
              <p>
                Where we rely on consent, you may withdraw it at any time. Withdrawal does not
                affect the lawfulness of processing carried out before withdrawal.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                5. Cookies and similar technologies
              </h3>
              <p>Our website may use cookies and similar technologies for:</p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>Essential website functionality and security.</li>
                <li>Remembering preferences.</li>
                <li>Website analytics and performance measurement.</li>
                <li>Marketing and advertising, if enabled.</li>
              </ul>
              <p>
                Where required by law, we will request your consent before placing non-essential
                cookies or using similar tracking technologies. You can manage your preferences
                through our cookie settings and, where applicable, your browser settings.
              </p>
              <p>
                Our use of third-party analytics, scheduling, advertising and embedded services will
                depend on the tools actually installed on the website.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                6. When we share information
              </h3>
              <p>
                We may share personal information with service providers that help us operate our
                business, including providers of:
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>Website hosting and infrastructure.</li>
                <li>Email and business communications.</li>
                <li>Scheduling and calendar management.</li>
                <li>Customer relationship management.</li>
                <li>Analytics and website performance.</li>
                <li>Cloud storage and collaboration.</li>
                <li>Payment processing and accounting.</li>
                <li>Security and technical support.</li>
              </ul>
              <p>
                These providers may process information on our behalf under appropriate contractual
                arrangements.
              </p>
              <p>
                We may also disclose information where required by law, to protect our rights, to
                respond to lawful requests from public authorities or in connection with a business
                restructuring, merger or acquisition.
              </p>
              <p>
                We do not authorise service providers to use personal information for their own
                unrelated purposes.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                7. International data transfers
              </h3>
              <p>
                Growen is based in India. Depending on where you and our service providers are
                located, personal information may be transferred to or accessed from other
                countries.
              </p>
              <p>
                Where applicable data protection laws restrict international transfers, we will use
                an appropriate transfer mechanism, such as an adequacy decision, Standard Contractual
                Clauses or another legally recognised safeguard, and take additional steps where
                required.
              </p>
              <p>
                You may contact us to request further information about the safeguards relevant to a
                particular transfer.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                8. How long we retain information
              </h3>
              <p>
                We retain personal information only for as long as reasonably necessary for the
                purposes described in this policy, including to:
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>Provide requested services.</li>
                <li>Maintain business and financial records.</li>
                <li>Resolve disputes.</li>
                <li>Enforce agreements.</li>
                <li>Meet legal and regulatory obligations.</li>
              </ul>
              <p>
                Retention periods depend on the type of information, the purpose for which it was
                collected and applicable legal requirements.
              </p>
              <p>
                For client data processed on behalf of a customer, retention, return and deletion
                will be governed by the relevant client agreement and DPA, subject to applicable
                legal obligations.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                9. How we protect information
              </h3>
              <p>
                We use appropriate technical and organisational measures intended to protect
                information against unauthorised access, loss, alteration, disclosure or
                destruction.
              </p>
              <p>
                Depending on the nature of the information and engagement, these measures may
                include access restrictions, authentication controls, encryption, secure transfer
                methods, backups and confidentiality obligations.
              </p>
              <p>
                No method of transmission or electronic storage is completely secure. We cannot
                guarantee absolute security.
              </p>
              <p>
                We do not request passwords through ordinary email. Access to client systems should
                be provided through approved, secure methods and limited to the agreed scope.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                10. Your privacy rights
              </h3>
              <p>
                Depending on your location and the applicable law, you may have rights to:
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>Request access to personal information we hold about you.</li>
                <li>Request correction of inaccurate or incomplete information.</li>
                <li>Request deletion of personal information.</li>
                <li>Request restriction of or object to certain processing.</li>
                <li>Request portability of certain information.</li>
                <li>Withdraw consent where processing is based on consent.</li>
                <li>
                  Opt out of certain targeted advertising, sale or sharing activities where
                  applicable.
                </li>
              </ul>
              <p>
                To exercise a right, contact us at{" "}
                <a
                  href="mailto:vasudev@thegrowen.com"
                  className="text-foreground underline underline-offset-4 hover:text-oxblood"
                >
                  vasudev@thegrowen.com
                </a>
                . We may need to verify your identity before responding.
              </p>
              <p>
                We will respond within the period required by applicable law. Some rights are subject
                to exceptions and limitations.
              </p>
              <p>
                If we process your information on behalf of a client, we may refer your request to
                that client or assist the client in responding, as required by our agreement and
                applicable law.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                11. Marketing communications
              </h3>
              <p>
                We may send business-related updates or marketing communications where permitted by
                applicable law.
              </p>
              <p>You can unsubscribe using the link in our emails or by contacting us.</p>
              <p>
                Unsubscribing from marketing will not prevent us from sending essential service,
                transactional, contractual or legal communications.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                12. Third-party websites and services
              </h3>
              <p>
                Our website may contain links to third-party websites or embed third-party services.
                Their privacy practices are governed by their own policies. We are not responsible
                for the privacy practices of websites or services that we do not operate.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">13. Children</h3>
              <p>
                Our services are intended for businesses and adults acting in a professional
                capacity. Our website is not directed at children, and we do not knowingly collect
                personal information from children through our general website forms.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                14. Client information and data processing
              </h3>
              <p>
                When providing services, Growen may access or process information on behalf of a
                client.
              </p>
              <p>In those circumstances:</p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>The client generally determines the purpose and scope of the processing.</li>
                <li>
                  Growen processes personal data in accordance with documented instructions and the
                  applicable service agreement and DPA.
                </li>
                <li>Access should be limited to what is necessary for the agreed work.</li>
                <li>
                  Sub-processors may be used where authorised and subject to appropriate contractual
                  safeguards.
                </li>
                <li>
                  Data will be returned or deleted in accordance with the relevant agreement and
                  applicable law.
                </li>
              </ul>
              <p>
                Clients must ensure that they have the necessary rights, notices, permissions and
                lawful basis to provide information or system access to Growen.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                15. Changes to this policy
              </h3>
              <p>
                We may update this Privacy Policy to reflect changes in our business, technology,
                services or legal obligations. The latest version will be published on this page with
                its updated date.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                16. Contact and complaints
              </h3>
              <p>
                For questions, requests or complaints relating to this Privacy Policy or our handling
                of personal information, contact:
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>Privacy and Grievance Contact: Vasudev Toshniwal</li>
                <li>
                  Email:{" "}
                  <a
                    href="mailto:vasudev@thegrowen.com"
                    className="text-foreground underline underline-offset-4 hover:text-oxblood"
                  >
                    vasudev@thegrowen.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <GlowingSeparator />

        {/* TERMS & CONDITIONS */}
        <section id="terms" className="scroll-mt-28 bg-cream-deep px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-4xl space-y-10 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <div className="border-b border-border pb-8">
              <p className="eyebrow text-oxblood">Terms</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                Terms &amp; Conditions
              </h2>
              <p className="mt-2 text-xs font-medium text-muted-foreground">
                Last updated: 09 December 2026
              </p>
              <p className="mt-5">
                Welcome to Growen. These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern your
                access to and use of{" "}
                <a
                  href="https://www.thegrowen.com"
                  className="text-foreground underline underline-offset-4 hover:text-oxblood"
                >
                  https://www.thegrowen.com
                </a>{" "}
                and the services provided by Growen.
              </p>
              <p className="mt-3">
                By accessing our website, submitting an enquiry, booking a call or purchasing our
                services, you agree to these Terms to the extent applicable to your interaction with
                us.
              </p>
              <p className="mt-3">
                If you enter into a separate proposal, statement of work, service agreement or other
                written contract with Growen, that agreement will govern the specific services and
                will take precedence over these Terms where the two conflict.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">1. Who we are</h3>
              <p>
                Growen is operated by ALERIX PRIVATE LIMITED, registered in India, with its
                registered address at H NO B-5/68-OLD B-65 WEST SADAT PUR EXTN DELHI 110094.
              </p>
              <p>
                In these Terms, &ldquo;Growen&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; and
                &ldquo;our&rdquo; refer to that legal entity.
              </p>
              <p>
                &ldquo;You&rdquo; and &ldquo;your&rdquo; refer to the individual or organisation
                accessing our website or engaging our services.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">2. Our services</h3>
              <p>
                Growen provides engineering-led growth services to businesses. Depending on the
                agreed scope, these may include:
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>Revenue infrastructure assessments and audits.</li>
                <li>Systems analysis and workflow reviews.</li>
                <li>Software and platform integrations.</li>
                <li>Business process automation.</li>
                <li>Data flow and system architecture improvements.</li>
                <li>Custom system design and development.</li>
                <li>Ongoing optimisation and technical support.</li>
              </ul>
              <p>
                The exact services, deliverables, timelines, responsibilities and fees will be
                described in the applicable proposal, statement of work or service agreement.
              </p>
              <p>
                We may decline an engagement where the proposed work falls outside our capabilities,
                available capacity, risk tolerance or agreed operating requirements.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                3. Website information and assessments
              </h3>
              <p>
                Information on our website, including articles, resources, tools and assessment
                results, is provided for general informational purposes.
              </p>
              <p>
                Our Free Revenue Assessment is a directional self-assessment based on the
                information you submit. Its results are not a technical audit, financial assessment,
                legal opinion, security review or guarantee of actual revenue performance.
              </p>
              <p>
                You are responsible for the accuracy and completeness of the information you
                provide.
              </p>
              <p>
                You must not use our website or assessment tools to submit unlawful content,
                malicious code, confidential third-party information without permission or sensitive
                personal information that we have not expressly agreed to receive.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                4. The 14-Day Revenue Infrastructure Audit
              </h3>
              <p>
                The Audit is a time-limited diagnostic engagement intended to examine agreed areas of
                your business&apos;s systems, data flows and workflows.
              </p>
              <p>
                The specific scope, deliverables and fee will be confirmed before the Audit begins.
              </p>
              <p>Unless otherwise agreed in writing:</p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>The Audit is diagnostic in nature.</li>
                <li>
                  It does not include implementation, software development, ongoing support or
                  production changes.
                </li>
                <li>
                  It does not constitute a penetration test, formal cybersecurity assessment, legal
                  audit, financial audit, regulatory certification or compliance certification.
                </li>
                <li>
                  Findings and recommendations are based on the information, system access and
                  cooperation made available during the engagement.
                </li>
                <li>
                  We do not guarantee that every issue, risk or opportunity will be identified.
                </li>
              </ul>
              <h4 className="pt-2 font-display text-base font-bold text-foreground">
                Audit commencement and timeline
              </h4>
              <p>The 14-day period begins once:</p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>The applicable fee has been paid.</li>
                <li>The scope has been agreed.</li>
                <li>
                  Required information, access and client-side prerequisites have been provided.
                </li>
              </ul>
              <p>
                If access, information, approvals or responses are delayed, the timeline may need to
                be adjusted. We will communicate material changes with you.
              </p>
              <h4 className="pt-2 font-display text-base font-bold text-foreground">
                Audit deliverables
              </h4>
              <p>
                Depending on the agreed scope, deliverables may include a system map, signal and gap
                register, opportunity prioritisation, revenue infrastructure blueprint and execution
                roadmap.
              </p>
              <p>
                The Audit does not include implementation unless expressly stated in a separate
                written agreement.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                5. Christmas Audit offer
              </h3>
              <p>
                Where Growen advertises a limited-time promotional Audit offer, the following
                conditions apply in addition to the Audit terms:
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>The offer is available to a maximum of 5 qualifying companies.</li>
                <li>
                  The promotional fee is USD 100, compared with the stated standard fee of USD 500,
                  for the same agreed Audit scope.
                </li>
                <li>
                  The offer is available until December 31, 2026, or until all available places have
                  been allocated, whichever occurs first.
                </li>
                <li>Each company may purchase one promotional Audit.</li>
                <li>
                  Participation is subject to a scoping call, qualification and written confirmation
                  of the agreed scope.
                </li>
                <li>A booking request does not guarantee acceptance into the offer.</li>
                <li>
                  The promotional fee is payable after the scoping call and before the Audit begins.
                </li>
                <li>
                  The promotional offer cannot be combined with other discounts unless expressly
                  stated.
                </li>
                <li>
                  <strong className="text-foreground">Implementation credit:</strong> The USD 100
                  promotional Audit fee will be credited against a subsequent Growen implementation
                  project only where the project is accepted by both parties in writing and meets
                  the following conditions: [insert minimum project value, credit expiry period and
                  other eligibility conditions].
                </li>
                <li>
                  The credit is not redeemable for cash, is non-transferable and cannot be applied
                  to unrelated services unless agreed in writing.
                </li>
              </ul>
              <p>
                Growen may withdraw or amend an offer before a purchase is accepted, subject to
                applicable law. Any accepted purchase will be governed by the terms confirmed at the
                time of purchase.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                6. Discovery and implementation calls
              </h3>
              <p>
                A discovery or scoping call is intended to understand your business, discuss your
                requirements and assess whether Growen may be suitable for the proposed work.
              </p>
              <p>
                A call does not create an obligation for either party to enter into a commercial
                engagement.
              </p>
              <p>
                An implementation discussion does not guarantee project acceptance, delivery dates,
                pricing or outcomes. Those details will be confirmed separately in writing.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                7. Fees, payment and taxes
              </h3>
              <p>
                Fees will be stated in the relevant proposal, order confirmation or service
                agreement.
              </p>
              <p>Unless otherwise agreed:</p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>Fees are payable in the currency stated in the proposal.</li>
                <li>
                  Applicable taxes, duties, bank charges and transaction fees will be identified
                  where relevant.
                </li>
                <li>
                  Payment must be made using the payment method and within the payment period
                  specified in the invoice.
                </li>
                <li>Work may be paused where an undisputed invoice remains overdue.</li>
                <li>
                  Any additional work outside the agreed scope may require a separate fee and
                  written approval.
                </li>
              </ul>
              <p>
                For international payments, the customer is responsible for ensuring that the correct
                amount is received, subject to applicable law and the payment arrangements agreed
                between the parties.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                8. Client responsibilities
              </h3>
              <p>You agree to:</p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>Provide accurate and complete information relevant to the engagement.</li>
                <li>Provide timely access to agreed systems, personnel and documentation.</li>
                <li>Ensure you have the necessary rights and permissions to provide such access.</li>
                <li>Maintain appropriate backups and business continuity arrangements.</li>
                <li>Review and approve deliverables and decisions within a reasonable timeframe.</li>
                <li>
                  Identify any legal, regulatory, security or operational restrictions relevant to
                  the work.
                </li>
                <li>Avoid sharing passwords or access credentials through insecure channels.</li>
              </ul>
              <p>
                You remain responsible for your business operations, customer relationships, legal
                obligations and decisions made using our recommendations.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                9. Scope changes and additional work
              </h3>
              <p>
                Any material change to the agreed scope, deliverables, systems, integrations or
                requirements may affect fees, resources and timelines.
              </p>
              <p>
                We will discuss such changes with you before proceeding. Additional work will be
                undertaken only after the revised scope and commercial terms are agreed in writing.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                10. Intellectual property
              </h3>
              <p>
                Each party retains ownership of intellectual property it owned or developed
                independently before the engagement.
              </p>
              <p>
                Subject to full payment of applicable fees, Growen grants or assigns to the client
                the rights expressly described in the relevant service agreement in relation to the
                custom deliverables created specifically for that client.
              </p>
              <p>Unless otherwise agreed:</p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  Growen retains ownership of its pre-existing tools, frameworks, methods,
                  templates, know-how, reusable components and general technical expertise.
                </li>
                <li>
                  Third-party software, libraries, platforms and materials remain subject to their
                  own licences and terms.
                </li>
                <li>
                  The client is responsible for maintaining appropriate licences for software and
                  platforms it uses.
                </li>
                <li>
                  Growen may reuse general skills, knowledge and experience gained during an
                  engagement, provided it does not disclose the client&apos;s confidential
                  information or personal data.
                </li>
              </ul>
              <p>
                No intellectual property rights are transferred beyond those expressly stated in the
                applicable agreement.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                11. Confidentiality
              </h3>
              <p>
                Each party may receive confidential business, technical, financial or operational
                information from the other.
              </p>
              <p>Each party agrees to:</p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>Use confidential information only for the purposes of the engagement.</li>
                <li>Protect it using reasonable safeguards.</li>
                <li>
                  Limit access to personnel and service providers who need it for the engagement and
                  are subject to appropriate confidentiality obligations.
                </li>
                <li>
                  Not disclose it to unauthorised third parties, except where required by law or
                  authorised in writing.
                </li>
              </ul>
              <p>
                These obligations do not apply to information that is publicly available through no
                breach, already lawfully known, independently developed or lawfully received from
                another source without confidentiality restrictions.
              </p>
              <p>
                Additional confidentiality and data protection obligations may be set out in a
                separate agreement.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                12. Privacy and data protection
              </h3>
              <p>
                Our handling of personal information collected through our website is described in
                our{" "}
                <a
                  href="#privacy"
                  className="text-foreground underline underline-offset-4 hover:text-oxblood"
                >
                  Privacy Policy
                </a>
                .
              </p>
              <p>
                Where Growen processes personal data on behalf of a client, the parties will enter
                into an appropriate Data Processing Agreement where required by applicable law.
              </p>
              <p>
                The client is responsible for ensuring it has a lawful basis and all necessary
                rights and permissions to provide personal data and system access to Growen.
              </p>
              <p>
                Growen will process personal data in accordance with the applicable agreement,
                documented instructions and relevant data protection obligations.
              </p>
              <p>
                Clients must not provide regulated, sensitive or special-category information unless
                the engagement has been expressly approved for that purpose and appropriate legal,
                technical and contractual safeguards have been agreed.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                13. Third-party platforms and services
              </h3>
              <p>
                Our services may involve third-party platforms, software, APIs, hosting providers
                and other services.
              </p>
              <p>
                Their availability, functionality, security, pricing and terms are controlled by
                their respective providers. We are not responsible for changes, outages or failures
                caused by third-party services outside our reasonable control.
              </p>
              <p>
                You remain responsible for maintaining your own third-party accounts, licences and
                subscriptions unless expressly agreed otherwise.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                14. No guarantee of business outcomes
              </h3>
              <p>
                Growen provides professional services, analysis, recommendations and technical
                implementation.
              </p>
              <p>
                We do not guarantee specific revenue growth, conversion rates, customer acquisition,
                retention, cost savings, investment returns or other business outcomes.
              </p>
              <p>
                Results depend on many factors outside our control, including your product, market,
                team, pricing, execution, customer behaviour, third-party systems and the quality of
                information made available to us.
              </p>
              <p>
                Our recommendations are intended to support business decision-making and should not
                be treated as legal, financial, tax, investment, medical or regulatory advice.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                15. Warranties and service limitations
              </h3>
              <p>
                We will perform agreed services with reasonable care and skill, subject to the
                applicable service agreement and mandatory law.
              </p>
              <p>
                Except for express commitments in a written agreement and warranties that cannot
                legally be excluded, the website and general informational materials are provided on
                an &ldquo;as available&rdquo; basis.
              </p>
              <p>
                We do not warrant that the website or third-party services will always be
                uninterrupted, error-free or available.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                16. Limitation of liability
              </h3>
              <p>
                Nothing in these Terms excludes or limits liability where such exclusion or
                limitation is prohibited by applicable law, including liability for fraud,
                fraudulent misrepresentation, wilful misconduct or other liability that cannot legally
                be limited.
              </p>
              <p>Subject to the above and to the extent permitted by law:</p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  Neither party will be liable for indirect or consequential losses, loss of
                  anticipated profits, loss of business opportunity or loss of goodwill arising from
                  the engagement.
                </li>
                <li>
                  Each party&apos;s aggregate liability will be governed by the cap stated in the
                  applicable service agreement.
                </li>
                <li>
                  Where no separate cap has been agreed, the parties will determine liability in
                  accordance with applicable law.
                </li>
              </ul>
              <p>
                Any negotiated liability cap, exclusions and exceptions should be expressly set out in
                the signed service agreement. Nothing in these website Terms is intended to
                override mandatory statutory rights.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                17. Suspension and termination
              </h3>
              <p>
                Either party may terminate an engagement in accordance with the applicable service
                agreement.
              </p>
              <p>
                We may suspend access to our website or services where reasonably necessary to
                address security risks, unlawful activity, non-payment or a material breach of these
                Terms.
              </p>
              <p>
                On termination, each party will comply with its applicable obligations regarding
                payment, confidentiality, intellectual property, data return or deletion and other
                provisions intended to survive termination.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                18. Acceptable use
              </h3>
              <p>You must not:</p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>Use our website for unlawful, fraudulent or harmful purposes.</li>
                <li>Attempt to gain unauthorised access to our systems or accounts.</li>
                <li>Interfere with the security or operation of our website.</li>
                <li>Introduce malware or malicious code.</li>
                <li>
                  Copy, scrape, reverse engineer or exploit our website or materials in violation of
                  applicable law or third-party rights.
                </li>
                <li>Misrepresent your identity or authority when engaging with us.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                19. Changes to these Terms
              </h3>
              <p>
                We may update these Terms from time to time. The latest version will be published on
                this page with its updated date.
              </p>
              <p>
                Changes will apply from the date of publication unless a different effective date is
                stated. Changes to an existing client engagement will be governed by the applicable
                signed agreement and mandatory law.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">
                20. Governing law and disputes
              </h3>
              <p>
                These Terms are governed by the laws of India, without prejudice to mandatory
                consumer or other legal protections that apply to a party.
              </p>
              <p>
                The courts of Delhi, India will have jurisdiction over disputes, subject to
                mandatory legal requirements.
              </p>
              <p>
                For international business engagements, the governing law, dispute resolution
                mechanism and forum should be expressly agreed in the relevant service agreement.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-foreground">21. Contact</h3>
              <p>For questions about these Terms, contact:</p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>ALERIX PRIVATE LIMITED</li>
                <li>H NO B-5/68-OLD B-65 WEST SADAT PUR EXTN DELHI 110094</li>
                <li>
                  Email:{" "}
                  <a
                    href="mailto:vasudev@thegrowen.com"
                    className="text-foreground underline underline-offset-4 hover:text-oxblood"
                  >
                    vasudev@thegrowen.com
                  </a>
                </li>
                <li>
                  Website:{" "}
                  <a
                    href="https://www.thegrowen.com"
                    className="text-foreground underline underline-offset-4 hover:text-oxblood"
                  >
                    https://www.thegrowen.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
