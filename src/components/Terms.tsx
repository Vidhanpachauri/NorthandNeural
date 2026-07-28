import { useReveal } from '../hooks/useReveal';

export default function Terms() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div className="relative pt-28 pb-24 lg:pt-36 lg:pb-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />
      <div ref={ref} className="reveal max-w-3xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 glass-card px-4 py-1.5 mb-5 text-xs font-medium text-muted uppercase tracking-wide">
            <i className="fa-solid fa-file-contract text-blue-400 text-[10px]"></i>
            Legal
          </div>
          <h1 className="text-4xl lg:text-5xl font-extrabold text-base tracking-tight mb-4">
            Terms &amp; <span className="text-gradient">Conditions</span>
          </h1>
          <p className="text-muted text-lg leading-relaxed">
            Welcome to North &amp; Neural AI. By placing an order or using this website, you agree to the terms below. Please read them before ordering.
          </p>
        </div>

        <div className="space-y-5">

          <div className="glass-card p-7">
            <h2 className="text-base font-bold mb-3">1. What We Offer</h2>
            <p className="text-muted text-sm leading-relaxed">
              We provide done-for-you digital services (such as websites, design, content, automation, and related work) delivered within the timeframes stated on our site (typically 24–72 hours per service, unless otherwise noted).
            </p>
          </div>

          <div className="glass-card p-7">
            <h2 className="text-base font-bold mb-4">2. Placing an Order</h2>
            <ul className="space-y-2.5">
              {[
                'When you place an order, you agree to provide accurate details about what you need.',
                'Delivery timelines begin once we have all the information required to start the work.',
                "If you don't provide necessary information (content, access, feedback, etc.), delivery may be delayed, and this delay is not our responsibility.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-muted text-sm leading-relaxed">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card p-7">
            <h2 className="text-base font-bold mb-4">3. Payment</h2>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-3 text-muted text-sm leading-relaxed">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                Payment is required before work begins, unless otherwise agreed in writing.
              </li>
              <li className="flex items-start gap-3 text-muted text-sm leading-relaxed">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                All prices are listed individually under their respective service categories and are subject to change without notice for future orders.
              </li>
              <li className="flex items-start gap-3 text-muted text-sm leading-relaxed">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                <span>
                  <span className="text-base font-semibold">Introductory offer:</span> Services with a 24–48 hour delivery window may be offered free of charge for a limited introductory period. This offer may be changed, limited, or ended at any time without prior notice.
                </span>
              </li>
            </ul>
          </div>

          <div className="glass-card p-7">
            <h2 className="text-base font-bold mb-4">4. Revisions</h2>
            <ul className="space-y-2.5">
              {[
                'We offer a reasonable number of revisions per service to make sure the final result matches what was agreed upon at the start.',
                'Revisions must relate to the original request. New requests outside the original scope may be treated as a new order.',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-muted text-sm leading-relaxed">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card p-7">
            <h2 className="text-base font-bold mb-3">5. Refund Policy</h2>
            <p className="text-muted text-sm leading-relaxed mb-4">
              We stand by our work. If we fail to deliver your service, or the final result does not reasonably match what was agreed at the time of ordering, you may request a refund.
            </p>
            <p className="text-base text-sm font-semibold mb-2.5">Refunds do not apply if:</p>
            <ul className="space-y-2.5 mb-4">
              {[
                'You simply change your mind after the work is delivered as agreed.',
                'The request changes significantly after work has already started.',
                'You do not respond to reasonable requests for information needed to complete the order.',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-muted text-sm leading-relaxed">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-muted text-sm leading-relaxed">
              Refund requests should be made within 6 days of delivery.
            </p>
          </div>

          <div className="glass-card p-7">
            <h2 className="text-base font-bold mb-3">6. Ownership of Final Work</h2>
            <p className="text-muted text-sm leading-relaxed">
              Once a service is fully paid for and delivered, ownership of the final deliverable (e.g., the website, design, or content produced) transfers to you. We retain no ongoing rights to the specific deliverable, though we may reference our general process or portfolio work unless you request otherwise.
            </p>
          </div>

          <div className="glass-card p-7">
            <h2 className="text-base font-bold mb-3">7. Our Responsibility (Liability)</h2>
            <p className="text-muted text-sm leading-relaxed mb-4">
              We do our best to deliver quality work, but we are not responsible for:
            </p>
            <ul className="space-y-2.5 mb-4">
              {[
                'Indirect losses (like lost profits or business opportunities) resulting from use of the delivered service.',
                'Issues caused by third-party tools, platforms, or services outside our control.',
                'Delays caused by incomplete information from you.',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-muted text-sm leading-relaxed">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-muted text-sm leading-relaxed">
              Our total liability for any order is limited to the amount you paid for that specific service.
            </p>
          </div>

          <div className="glass-card p-7">
            <h2 className="text-base font-bold mb-3">8. Guidance &amp; Roadmap</h2>
            <p className="text-muted text-sm leading-relaxed">
              For applicable services, we may provide basic guidance on managing what we've delivered, along with a short roadmap of suggested next steps after completion. This is offered as a helpful add-on and does not constitute ongoing support, maintenance, or consulting unless separately agreed.
            </p>
          </div>

          <div className="glass-card p-7">
            <h2 className="text-base font-bold mb-4">9. Cancellations</h2>
            <ul className="space-y-2.5">
              {[
                'You may cancel an order before work has started for a full refund.',
                'Once work has started, refunds are handled according to Section 5 above.',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-muted text-sm leading-relaxed">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card p-7">
            <h2 className="text-base font-bold mb-3">10. Changes to These Terms</h2>
            <p className="text-muted text-sm leading-relaxed">
              We may update these terms from time to time. Continued use of the site or ordering of services after changes means you accept the updated terms.
            </p>
          </div>

          <div className="glass-card p-7">
            <h2 className="text-base font-bold mb-3">11. Contact</h2>
            <p className="text-muted text-sm leading-relaxed">
              Questions about these terms? Reach out via{' '}
              <a href="mailto:hello.northandneural@gmail.com" className="text-blue-400 hover:underline">
                hello.northandneural@gmail.com
              </a>.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
