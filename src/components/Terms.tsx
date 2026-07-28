import { useReveal } from '../hooks/useReveal';

interface Clause {
  heading: string;
  body: string[];
}

const CLAUSES: Clause[] = [
  {
    heading: '1. Acceptance of Terms',
    body: [
      'These Terms & Conditions ("Terms") govern your use of the North & Neural AI website and the services we provide. By placing an order, browsing the site, or engaging with us in any way, you agree to be bound by these Terms.',
      'If you do not agree with any part of these Terms, you should not place an order or use our services.',
    ],
  },
  {
    heading: '2. Services',
    body: [
      'North & Neural AI provides a marketplace of done-for-you services across categories including social media, web development, design, research, automation, and video content. Each service listing describes the scope, deliverables, and estimated delivery time.',
      'Service descriptions, pricing, and delivery times are estimates and may vary based on project complexity and client responsiveness. We aim to meet stated timeframes consistently.',
      'Recurring services (such as social media management) are billed on a monthly basis. One-time services are charged once and delivered as specified.',
    ],
  },
  {
    heading: '3. Orders & Payment',
    body: [
      'By placing an order, you commit to the selected service and agree to pay the stated price. Payment is required before work begins unless otherwise agreed in writing.',
      'You agree to provide accurate project details, references, and any access or assets required to complete the work. Delays caused by missing information may extend the delivery timeline.',
    ],
  },
  {
    heading: '4. Delivery & Revisions',
    body: [
      'Deliverables are typically completed within 24 to 72 hours for standard services, and up to 5 days for complex projects. Delivery times are estimates, not guarantees.',
      'Each service includes a reasonable number of revisions as specified in the service description. Additional revisions beyond the included scope may incur extra charges.',
    ],
  },
  {
    heading: '5. Intellectual Property',
    body: [
      'Ownership of final deliverables transfers to the client upon full payment. Until payment is received, all work remains the property of North & Neural AI.',
      'We retain the right to showcase completed work in our portfolio or marketing materials unless you request otherwise in writing.',
    ],
  },
  {
    heading: '6. Refunds',
    body: [
      'If we are unable to deliver what was promised, or the deliverable does not meet the agreed brief, you are eligible for a full refund within 7 days of your order.',
      'Refunds are not available once a deliverable has been approved by you, or for services that have been substantially completed and delivered.',
      'Recurring service plans can be cancelled at any time. Cancellation stops future billing but does not refund the current billing period.',
    ],
  },
  {
    heading: '7. Client Responsibilities',
    body: [
      'You agree to respond to requests for information, feedback, or approvals in a timely manner. Extended client delays may result in adjusted delivery timelines.',
      'You are responsible for the accuracy of all content, branding, and information you provide to us. We are not liable for errors arising from incorrect or incomplete client input.',
    ],
  },
  {
    heading: '8. Limitation of Liability',
    body: [
      'North & Neural AI is not liable for indirect, incidental, or consequential damages arising from the use of our services.',
      'Our total liability for any claim related to a service is limited to the amount you paid for that specific service.',
      'We are not responsible for outcomes resulting from how you use or implement the delivered work.',
    ],
  },
  {
    heading: '9. Privacy',
    body: [
      'Customer information — including name, email, and project details — is used only to fulfill orders and is not sold to third parties.',
      'A full privacy statement is available on our Terms & Refund Policy page.',
    ],
  },
  {
    heading: '10. Changes to These Terms',
    body: [
      'We may update these Terms from time to time. The most current version will always be posted on this page. Continued use of our services after changes constitutes acceptance of the updated Terms.',
    ],
  },
  {
    heading: '11. Contact',
    body: [
      'For any questions about these Terms & Conditions, contact us at hello.northandneural@gmail.com.',
    ],
  },
];

export default function Terms() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div className="relative pt-28 pb-24 lg:pt-36 lg:pb-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />
      <div ref={ref} className="reveal max-w-3xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 glass-card px-4 py-1.5 mb-5 text-xs font-medium text-muted uppercase tracking-wide">
            <i className="fa-solid fa-file-contract text-blue-400 text-[10px]"></i>
            Legal
          </div>
          <h1 className="text-4xl lg:text-5xl font-extrabold text-base tracking-tight mb-4">
            Terms &amp; <span className="text-gradient">Conditions</span>
          </h1>
          <p className="text-muted text-lg leading-relaxed">
            The terms that govern your use of North &amp; Neural AI and our services.
          </p>
        </div>

        <div className="space-y-5">
          {CLAUSES.map((clause) => (
            <div key={clause.heading} className="glass-card p-7">
              <h2 className="text-base font-bold text-base mb-3">{clause.heading}</h2>
              <div className="space-y-3">
                {clause.body.map((p, i) => (
                  <p key={i} className="text-muted text-sm leading-relaxed">{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="text-subtle text-xs text-center mt-10">
          Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>
    </div>
  );
}
