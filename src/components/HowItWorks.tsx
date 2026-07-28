import { useReveal } from '../hooks/useReveal';

const STEPS = [
  {
    num: '01',
    icon: 'fa-solid fa-compass',
    title: 'Choose a Service',
    desc: 'Browse 20+ done-for-you services across social media, websites, design, research, automation, and video. Pick what you need.',
  },
  {
    num: '02',
    icon: 'fa-solid fa-credit-card',
    title: 'Place Your Order',
    desc: 'Send your brief and confirm the order. No lengthy onboarding, no proposals, no discovery calls. Just the essentials.',
  },
  {
    num: '03',
    icon: 'fa-solid fa-microchip',
    title: 'Execution & Delivery',
    desc: 'Your project is handled with precision and speed by our production team, using the best available technology.',
  },
  {
    num: '04',
    icon: 'fa-solid fa-box-open',
    title: 'Receive Deliverables',
    desc: 'Get your finished work in 24–72 hours. Review, request revisions if needed, and put it to work immediately.',
  },
];

export default function HowItWorks() {
  const headerRef = useReveal<HTMLDivElement>();
  const gridRef = useReveal<HTMLDivElement>();
  const beyondRef = useReveal<HTMLDivElement>();

  return (
    <section id="how-it-works" className="relative py-24 lg:py-32 border-t border-base">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div ref={headerRef} className="reveal text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 glass-card px-4 py-1.5 mb-5 text-xs font-medium text-muted uppercase tracking-wide">
            <i className="fa-solid fa-route text-blue-400 text-[10px]"></i>
            Simple 4-Step Process
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-base tracking-tight mb-4">
            How <span className="text-gradient">It Works</span>
          </h2>
          <p className="text-muted text-lg leading-relaxed">
            From order to delivery in four steps. No meetings, no project managers, no waiting.
          </p>
        </div>

        <div ref={gridRef} className="reveal grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((step, i) => (
            <div key={step.num} className="relative">
              {/* Connector line */}
              {i < STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-px bg-gradient-to-r from-blue-500/30 to-transparent" />
              )}
              <div className="glass-card card-hover p-6 h-full">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl btn-gradient flex items-center justify-center">
                    <i className={`${step.icon} text-white`}></i>
                  </div>
                  <span className="text-3xl font-extrabold text-base opacity-10">{step.num}</span>
                </div>
                <h3 className="text-base font-semibold text-lg mb-2.5">{step.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Beyond delivery */}
        <div ref={beyondRef} className="reveal mt-14 max-w-4xl mx-auto">
          <div className="glass-card p-8 lg:p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-blue-600/10 blur-[100px] pointer-events-none" />
            <div className="relative z-10 flex flex-col lg:flex-row items-start gap-6 lg:gap-8">
              <div className="w-14 h-14 rounded-xl btn-gradient flex items-center justify-center shrink-0">
                <i className="fa-solid fa-compass text-white text-lg"></i>
              </div>
              <div>
                <h3 className="text-xl lg:text-2xl font-bold text-base mb-3">
                  Beyond <span className="text-gradient">Delivery</span>
                </h3>
                <p className="text-muted text-sm lg:text-base leading-relaxed">
                  Beyond delivery, we equip you with practical guidance to get the most from your service — and once complete, a tailored roadmap for what to do next. Whether it's scaling the work, integrating it into your workflow, or planning the next phase, you'll know exactly where to go from here.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
