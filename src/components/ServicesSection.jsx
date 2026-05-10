import { useState, useEffect, useRef } from 'react';

const ServicesSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.05 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const serviceCategories = [
    {
      title: "Living Rooms",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
      ),
      features: [
        "Furniture Curation",
        "Optimal Spatial Layout",
        "Material Integration"
      ]
    },
    {
      title: "Bedrooms",
      image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8h18M9 8V4m6 4V4" />
        </svg>
      ),
      features: [
        "Private Retreat Design",
        "Custom Wardrobes",
        "Ambiance Control"
      ]
    },
    {
      title: "Storage Systems",
      image: "/storage.jpg",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
      ),
      features: [
        "Bespoke Cabinetry",
        "High-Efficiency Layouts",
        "Utility & Pantry"
      ]
    },
    {
      title: "Lighting & Wall Treatments",
      image: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=800&q=80",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      features: [
        "Ambiance & Mood Lighting",
        "Textured Finishes",
        "Character & Depth"
      ]
    }
  ];

  return (
    <section
      ref={sectionRef}
      className="py-12 md:py-16 relative overflow-hidden"
      style={{ backgroundColor: '#E8E0D5' }}
    >
      {/* Elegant background pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent-gold/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-gold/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container-custom px-4 md:px-8 relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-10 transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}
        >
          <p className="text-sm tracking-[0.3em] uppercase text-accent-gold mb-4">
            Your Vision, Our Craft
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading" style={{ color: '#0F172A' }}>
            Service Scope
          </h2>
          <p className="mt-4 text-lg" style={{ color: '#475569' }}>
            Designing complete interior environments.
          </p>
          <div className="h-0.5 bg-accent-gold mt-6 mx-auto w-20" />
        </div>

        {/* Service Categories Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {serviceCategories.map((category, index) => (
            <div
              key={category.title}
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
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    style={{ filter: 'sepia(20%) saturate(80%)' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  
                  {/* Title Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 flex items-center justify-center rounded-full"
                        style={{
                          backgroundColor: '#D4AF37',
                          color: 'white'
                        }}
                      >
                        {category.icon}
                      </div>
                      <h3 className="text-xl font-heading text-white">
                        {category.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <ul className="space-y-3">
                    {category.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="text-sm flex items-center gap-3"
                        style={{ color: '#475569' }}
                      >
                        <span
                          className="w-2 h-2 rounded-full flex-shrink-0"
                          style={{ backgroundColor: '#D4AF37' }}
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;
