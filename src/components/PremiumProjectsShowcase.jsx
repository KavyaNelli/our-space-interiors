import { useState } from 'react';

const initialProjects = [
  {
    id: 'aura-essence',
    name: 'Aura Essence',
    subtitle: 'Modern Living Redefined',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
  },
  {
    id: 'harmony',
    name: 'Harmony',
    subtitle: 'Balanced Elegance',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
  },
  {
    id: 'symphony',
    name: 'Symphony',
    subtitle: 'Timeless Sophistication',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
  },
];

const PremiumProjectsShowcase = () => {
  const [positions, setPositions] = useState(['left', 'center', 'right']);

  const handleCardClick = (clickedIndex) => {
    // Determine rotation based on which card was clicked
    // We need to rotate so the clicked card goes to center
    const currentCenterIndex = positions.indexOf('center');
    
    if (clickedIndex === currentCenterIndex) {
      // Clicked on center card - scroll to section
      return;
    }
    
    // Calculate how many positions to rotate
    // If clicking right card (index 2 when center is 1), rotate left by 1
    // If clicking left card (index 0 when center is 1), rotate right by 1
    const diff = clickedIndex - currentCenterIndex;
    
    // Rotate positions array
    // Positive diff means we need to rotate left (clicked card is to the right)
    // Negative diff means we need to rotate right (clicked card is to the left)
    let newPositions;
    if (diff === 1 || diff === -2) {
      // Rotate left: left -> center, center -> right, right -> left
      newPositions = [positions[2], positions[0], positions[1]];
    } else {
      // Rotate right: right -> center, center -> left, left -> right
      newPositions = [positions[1], positions[2], positions[0]];
    }
    
    setPositions(newPositions);
  };

  const handleScrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const projects = initialProjects.map((project, index) => ({
    ...project,
    position: positions[index],
  }));

  return (
    <section className="section-padding bg-primary-cream overflow-hidden">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-accent-gold text-xs tracking-[0.3em] uppercase font-body mb-3">
            Our Signature Collections
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-text-charcoal mb-4">
            Premium Projects
          </h2>
          <div className="w-24 h-[1px] bg-accent-gold mx-auto" />
        </div>

        {/* Stacked Cards Container */}
        <div className="relative flex items-center justify-center min-h-[500px] md:min-h-[600px] lg:min-h-[650px]">
          {projects.map((project, index) => {
            const isCenter = project.position === 'center';
            const isLeft = project.position === 'left';
            const isRight = project.position === 'right';

            return (
              <div
                key={project.id}
                onClick={() => {
                  if (isCenter) {
                    handleScrollToSection(project.id);
                  } else {
                    handleCardClick(index);
                  }
                }}
                className={`
                  absolute cursor-pointer group
                  transition-all duration-500 ease-out
                  ${isCenter 
                    ? 'z-30 w-[280px] h-[380px] md:w-[320px] md:h-[450px] lg:w-[380px] lg:h-[520px]' 
                    : 'z-10 w-[240px] h-[320px] md:w-[280px] md:h-[380px] lg:w-[320px] lg:h-[440px]'
                  }
                  ${isLeft 
                    ? '-translate-x-[60%] md:-translate-x-[70%] lg:-translate-x-[75%]' 
                    : ''
                  }
                  ${isRight 
                    ? 'translate-x-[60%] md:translate-x-[70%] lg:translate-x-[75%]' 
                    : ''
                  }
                  ${!isCenter ? 'opacity-70 hover:opacity-90' : ''}
                `}
              >
                {/* Card Container */}
                <div className={`
                  relative w-full h-full rounded-lg overflow-hidden
                  shadow-2xl transition-all duration-500
                  ${isCenter 
                    ? 'group-hover:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.4)] group-hover:scale-[1.02]' 
                    : 'group-hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.35)] group-hover:scale-[1.03] group-hover:z-40'
                  }
                `}>
                  {/* Background Image */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${project.image})` }}
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  
                  {/* Gold Accent Border on Hover */}
                  <div className={`
                    absolute inset-0 border-2 rounded-lg transition-all duration-500
                    ${isCenter 
                      ? 'border-accent-gold/0 group-hover:border-accent-gold/60' 
                      : 'border-accent-gold/0 group-hover:border-accent-gold/50'
                    }
                  `} />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    {/* Subtitle */}
                    <p className="text-white/70 text-xs tracking-[0.2em] uppercase font-body mb-2 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                      {project.subtitle}
                    </p>
                    
                    {/* Project Name */}
                    <h3 className={`
                      font-heading text-white mb-3
                      ${isCenter ? 'text-2xl md:text-3xl lg:text-4xl' : 'text-xl md:text-2xl lg:text-3xl'}
                    `}>
                      {project.name}
                    </h3>
                    
                    {/* Decorative Line */}
                    <div className="w-12 h-[2px] bg-accent-gold mb-4 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                    
                    {/* View Project Text */}
                    <p className="text-white/90 text-sm font-body flex items-center gap-2 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-200">
                      <span>{isCenter ? 'View Project' : 'Click to View'}</span>
                      <svg 
                        className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </p>
                  </div>

                  {/* Corner Accent */}
                  <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-white/30 rounded-tr opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Instructions */}
        <p className="text-center text-text-light text-sm mt-8 md:hidden">
          Tap a project to explore
        </p>
      </div>
    </section>
  );
};

export default PremiumProjectsShowcase;
