import { useState, useEffect, useRef } from 'react';

const PaymentStructure = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const paymentStages = [
    {
      step: 1,
      title: "Booking",
      description: "Initiate work and reserve resources.",
      percentage: 10,
      color: "#D4AF37",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80"
    },
    {
      step: 2,
      title: "Design Freeze",
      description: "Finalize plans, materials, and specifications.",
      percentage: 40,
      color: "#1E293B",
      image: "/design.png"
    },
    {
      step: 3,
      title: "Execution",
      description: "As physical work progresses and materials are installed.",
      percentage: 40,
      color: "#475569",
      image: "/execution.png"
    },
    {
      step: 4,
      title: "Handover",
      description: "Project completion and final walkthrough.",
      percentage: 10,
      color: "#D4AF37",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
    }
  ];

  return (
    <section
      ref={sectionRef}
      className="py-12 md:py-16"
      style={{ backgroundColor: '#E8E0D5' }}
    >
      <div className="container-custom px-4 md:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-6 transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}
        >
          <p className="text-sm tracking-[0.3em] uppercase mb-4" style={{ color: '#D4AF37' }}>
            Financial Planning
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading uppercase tracking-wide" style={{ color: '#0F172A' }}>
            Payment Structure
          </h2>
          <p className="mt-4 text-lg max-w-3xl mx-auto" style={{ color: '#475569' }}>
            Transparency and predictability in project payments aligned with key progression points.
          </p>
          <div className="h-0.5 mt-6 mx-auto w-20" style={{ backgroundColor: '#D4AF37' }} />
        </div>

        {/* Payment Timeline */}
        <div className="max-w-6xl mx-auto mt-16">
          {/* Timeline Line - Desktop */}
          <div className="hidden lg:block relative h-1 mb-12" style={{ backgroundColor: '#D4CFC7' }}>
            <div
              className="absolute top-0 left-0 h-full transition-all duration-1000 ease-out"
              style={{
                width: isVisible ? '100%' : '0%',
                backgroundColor: '#D4AF37'
              }}
            />
          </div>

          {/* Payment Stages Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {paymentStages.map((stage, index) => (
              <div
                key={stage.step}
                className={`relative transition-all duration-700 ease-out ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-32'
                }`}
                style={{ transitionDelay: `${(index + 1) * 150}ms` }}
              >
                <div
                  className="h-full overflow-hidden transition-all duration-300 hover:-translate-y-2"
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #D4CFC7',
                    borderRadius: '12px',
                    boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)'
                  }}
                >
                  {/* Image */}
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={stage.image}
                      alt={stage.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      style={{ filter: 'sepia(20%) saturate(80%)' }}
                    />
                    <div 
                      className="absolute inset-0"
                      style={{ backgroundColor: `${stage.color}20` }}
                    />
                    
                    {/* Step Number Badge */}
                    <div
                      className="absolute top-4 left-4 w-10 h-10 flex items-center justify-center text-white text-lg font-heading rounded-full"
                      style={{
                        backgroundColor: stage.color,
                        boxShadow: `0 4px 12px ${stage.color}60`
                      }}
                    >
                      {stage.step}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 text-center">
                    {/* Title */}
                    <h3
                      className="text-lg font-heading mb-2 uppercase tracking-wide"
                      style={{ color: '#0F172A' }}
                    >
                      {stage.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm mb-4" style={{ color: '#475569' }}>
                      {stage.description}
                    </p>

                    {/* Percentage */}
                    <div
                      className="inline-flex items-center justify-center px-6 py-2 rounded-full"
                      style={{
                        backgroundColor: `${stage.color}15`,
                        border: `2px solid ${stage.color}40`
                      }}
                    >
                      <span
                        className="text-2xl font-heading"
                        style={{ color: stage.color }}
                      >
                        {stage.percentage}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Connector for mobile */}
                {index < paymentStages.length - 1 && (
                  <div
                    className="lg:hidden absolute left-1/2 -bottom-6 w-px h-6 -translate-x-1/2"
                    style={{ backgroundColor: '#D4CFC7' }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Summary */}
          <div
            className={`mt-12 text-center transition-all duration-700 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
            style={{ transitionDelay: '800ms' }}
          >
            <div
              className="inline-flex items-center gap-4 px-8 py-4 rounded-full"
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #D4CFC7'
              }}
            >
              <span style={{ color: '#475569' }}>Total Payment Milestones:</span>
              <span className="text-2xl font-heading" style={{ color: '#D4AF37' }}>
                4 Stages
              </span>
              <span style={{ color: '#475569' }}>|</span>
              <span style={{ color: '#475569' }}>100% Transparent</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaymentStructure;
