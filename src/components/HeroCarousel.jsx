import { useState, useEffect } from 'react'

const heroImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80",
    alt: "Luxury Living Room"
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=80",
    alt: "Modern Kitchen"
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80",
    alt: "Elegant Bedroom"
  }
]

const HeroCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const nextSlide = () => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrentIndex((prev) => (prev + 1) % heroImages.length)
  }

  const prevSlide = () => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrentIndex((prev) => (prev - 1 + heroImages.length) % heroImages.length)
  }

  const goToSlide = (index) => {
    if (isTransitioning || index === currentIndex) return
    setIsTransitioning(true)
    setCurrentIndex(index)
  }

  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide()
    }, 5000)

    return () => clearInterval(timer)
  }, [isTransitioning])

  // Handle transition complete
  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsTransitioning(false)
    }, 500)

    return () => clearTimeout(timeout)
  }, [currentIndex])

  return (
    <div className="relative w-full h-[60vh] md:h-[70vh] lg:h-[80vh] overflow-hidden">
      {/* Slides */}
      {heroImages.map((image, index) => (
        <div
          key={image.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={image.src}
            alt={image.alt}
            className="w-full h-full object-cover"
          />
          {/* Soft warm dark overlay */}
          <div className="absolute inset-0 bg-[#1E1A17]/45" />
        </div>
      ))}

      {/* Hero Content Block - Premium centered overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div 
            className="px-12 py-16 md:px-16 md:py-20"
            style={{ 
              backgroundColor: 'rgba(30, 26, 23, 0.38)',
              border: '1px solid rgba(255,255,255,0.12)',
              backdropFilter: 'blur(8px)',
              borderRadius: '4px'
            }}
          >
            <p className="text-white/80 text-sm tracking-[0.4em] uppercase mb-5 font-body">
              Premium Interiors
            </p>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-heading text-white mb-6 leading-tight">
              Crafting Timeless Spaces
            </h2>
            <p className="text-white/75 text-lg md:text-xl font-elegant leading-relaxed max-w-2xl mx-auto mb-10">
              We transform your vision into elegant living spaces that reflect your unique personality and lifestyle.
            </p>
            <a
              href="/portifolio.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-semibold px-10 py-4 rounded-[4px] transition-all duration-300 hover:shadow-lg"
              style={{ backgroundColor: '#C6A46A', color: 'white' }}
            >
              Explore Portfolio
            </a>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center
                   bg-white/10 backdrop-blur-sm text-white rounded-full border border-white/20
                   hover:bg-white/20 transition-all duration-300 group"
        aria-label="Previous slide"
      >
        <svg className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center
                   bg-white/10 backdrop-blur-sm text-white rounded-full border border-white/20
                   hover:bg-white/20 transition-all duration-300 group"
        aria-label="Next slide"
      >
        <svg className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? 'bg-white w-8'
                : 'bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="absolute bottom-6 right-6 text-white/50 text-sm font-body">
        {currentIndex + 1} / {heroImages.length}
      </div>
    </div>
  )
}

export default HeroCarousel
