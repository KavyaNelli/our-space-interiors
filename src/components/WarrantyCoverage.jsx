import { useState, useEffect, useRef } from 'react';

const WarrantyCoverage = () => {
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

  const warrantyFeatures = [
    {
      title: "Decades of Confidence",
      subtitle: "Comprehensive 10-Year Coverage",
      description: "Dedicated to long-term structural integrity and finish standards.",
      image: "/warranty.png",
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      title: "Verified Material Quality",
      subtitle: "Premium Sourcing",
      description: "Utilizing materials from trusted partners, ensuring lasting durability.",
      image: "/material.jpg",
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      )
    },
    {
      title: "Certified Craftsmanship",
      subtitle: "Rigorous Standards",
      description: "Meticulous execution by skilled artisans, following established joinery standards.",
      image: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=800&q=80",
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: "Lasting Value Assurance",
      subtitle: "Extended Service Life",
      description: "Performance designed to endure, ensuring value that lasts.",
      image: "/elegance.png",
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  return (
    <section
      ref={sectionRef}
      className="py-12 md:py-16"
      style={{ backgroundColor: '#FAF7F2' }}
    >
      <div className="container-custom px-4 md:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-10 transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}
        >
          <p className="text-sm tracking-[0.3em] uppercase mb-4" style={{ color: '#D4AF37' }}>
            Our Promise
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading uppercase tracking-wide" style={{ color: '#0F172A' }}>
            Warranty Coverage
          </h2>
          <div className="h-0.5 mt-6 mx-auto w-20" style={{ backgroundColor: '#D4AF37' }} />
        </div>

        {/* Warranty Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {warrantyFeatures.map((feature, index) => (
            <div
              key={feature.title}
              className={`group transition-all duration-700 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-32'
              }`}
              style={{ transitionDelay: `${(index + 1) * 100}ms` }}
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
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-110 ${
                      feature.image === '/warranty.png' ? 'object-contain' : 'object-cover'
                    }`}
                    style={{
                      filter: 'sepia(20%) saturate(80%)',
                      backgroundColor: feature.image === '/warranty.png' ? '#FAF7F2' : undefined
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  
                  {/* Title Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3
                      className="text-xl font-heading uppercase tracking-wide text-white mb-1"
                    >
                      {feature.title}
                    </h3>
                    <p className="text-sm font-medium text-white">
                      {feature.subtitle}
                    </p>
                  </div>

                  {/* Icon Badge */}
                  <div
                    className="absolute top-4 right-4 w-14 h-14 flex items-center justify-center rounded-full"
                    style={{
                      backgroundColor: 'rgba(212, 175, 55, 0.9)',
                      color: 'white',
                      backdropFilter: 'blur(4px)'
                    }}
                  >
                    {feature.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-sm leading-relaxed" style={{ color: '#475569' }}>
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WarrantyCoverage;
