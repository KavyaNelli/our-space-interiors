import { useState, useEffect, useRef } from 'react';

const ExpertiseSection = () => {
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

  const handleKnowMore = () => {
    window.open('/KASABELLA_ourspace.pdf', '_blank');
  };

  return (
    <section
      ref={sectionRef}
      className="py-12 md:py-16"
      style={{ backgroundColor: '#FAF7F2' }}
    >
      <div className="container-custom px-4 md:px-8">
        {/* Our Expertise Section Header */}
        <div
          className={`text-center mb-10 transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}
        >
          <p className="text-sm tracking-[0.3em] uppercase text-accent-gold mb-4">
            Our Expertise
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading" style={{ color: '#0F172A' }}>
            What We Do
          </h2>
          <div className="h-0.5 bg-accent-gold mt-6 mx-auto w-20" />
        </div>

        {/* Service Cards Grid */}
        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Residential Card */}
          <div
            className={`group relative overflow-hidden transition-all duration-700 ease-out hover:-translate-y-2 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-32'
            }`}
            style={{ 
              transitionDelay: '100ms',
              backgroundColor: '#FFFFFF',
              border: '1px solid #D4CFC7',
              borderRadius: '10px',
              boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)'
            }}
          >
            {/* Card Image */}
            <div className="relative h-64 md:h-80" style={{ backgroundColor: '#FAF7F2' }}>
              <img
                src="/Logo_Kasabella.PNG"
                alt="Kasabella Interiors"
                className="w-full h-full object-contain p-10 mix-blend-multiply filter sepia-[30%] hue-rotate-[10deg] contrast-[90%]"
                style={{ mixBlendMode: 'multiply' }}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/20 via-[#D4CFC7]/10 to-transparent pointer-events-none mix-blend-multiply" />
              <div className="absolute inset-0 bg-[#FAF7F2]/80 pointer-events-none mix-blend-overlay" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
              
              {/* Icon Badge */}
              <div className="absolute top-6 right-6 w-14 h-14 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md">
                <svg className="w-7 h-7 text-accent-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
            </div>

            {/* Card Content */}
            <div className="p-6 md:p-8">
              <h3 className="text-2xl md:text-3xl font-heading mb-4" style={{ color: '#0F172A' }}>
                Residential Interiors
              </h3>
              <p className="font-body leading-relaxed mb-6" style={{ color: '#475569' }}>
                Transform your living spaces into elegant sanctuaries. From cozy apartments to luxury villas, we craft personalized interiors that reflect your lifestyle and aspirations.
              </p>

              <button
                onClick={handleKnowMore}
                className="px-8 py-3.5 font-medium transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                style={{
                  backgroundColor: '#D4AF37',
                  color: 'white',
                  borderRadius: '4px'
                }}
              >
                Know More
              </button>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>

          {/* Commercial Card */}
          <div
            className={`group relative overflow-hidden transition-all duration-700 ease-out hover:-translate-y-2 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-32'
            }`}
            style={{
              transitionDelay: '200ms',
              backgroundColor: '#FFFFFF',
              border: '1px solid #D4CFC7',
              borderRadius: '10px',
              boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)'
            }}
          >
            {/* Card Image */}
            <div className="relative h-64 md:h-80" style={{ backgroundColor: '#FAF7F2' }}>
              <img
                src="/Logo_Gridspace.JPG"
                alt="Commercial Interiors"
                className="w-full h-full object-contain p-10 mix-blend-multiply filter sepia-[30%] hue-rotate-[10deg] contrast-[90%]"
                style={{ mixBlendMode: 'multiply' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />

              {/* Coming Soon Badge */}
              <div className="absolute top-6 right-6 px-4 py-2 rounded-[4px]" style={{ backgroundColor: '#0F172A' }}>
                <span className="text-xs font-medium tracking-wider uppercase" style={{ color: '#FAF7F2' }}>
                  Coming Soon
                </span>
              </div>

              {/* Icon Badge */}
              <div className="absolute top-6 left-6 w-14 h-14 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md">
                <svg className="w-7 h-7 text-accent-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
            </div>

            {/* Card Content */}
            <div className="p-6 md:p-8">
              <h3 className="text-2xl md:text-3xl font-heading mb-4" style={{ color: '#0F172A' }}>
                Commercial Interiors
              </h3>
              <p className="font-body leading-relaxed mb-6" style={{ color: '#475569' }}>
                Elevate your business environment with sophisticated office designs, retail spaces, and hospitality venues that inspire productivity and leave lasting impressions.
              </p>

              <div className="px-8 py-3.5 rounded-[4px] font-medium inline-flex items-center gap-2"
                   style={{ border: '1px solid #D4CFC7', backgroundColor: '#FAF7F2', color: '#475569' }}>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Coming Soon
              </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute inset-0 bg-white/10 pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;
