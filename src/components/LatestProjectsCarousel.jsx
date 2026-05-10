import { useState, useRef, useEffect } from 'react'

const projects = [
  {
    id: 1,
    title: "Modern Living Room",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80"
  },
  {
    id: 2,
    title: "Luxury Kitchen",
    category: "Kitchen",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80"
  },
  {
    id: 3,
    title: "Elegant Bedroom",
    category: "Bedroom",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
  },
  {
    id: 4,
    title: "Contemporary Dining",
    category: "Dining",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80"
  },
  {
    id: 5,
    title: "Minimalist Office",
    category: "Office",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80"
  },
  {
    id: 6,
    title: "Classic Bathroom",
    category: "Bathroom",
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80"
  },
  {
    id: 7,
    title: "Scandinavian Space",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
  },
  {
    id: 8,
    title: "Urban Loft",
    category: "Apartment",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80"
  },
  {
    id: 9,
    title: "Garden Patio",
    category: "Outdoor",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80"
  },
  {
    id: 10,
    title: "Studio Apartment",
    category: "Small Space",
    image: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80"
  },
  {
    id: 11,
    title: "Vintage Corner",
    category: "Renovation",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80"
  },
  {
    id: 12,
    title: "Penthouse Suite",
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80"
  },
  {
    id: 13,
    title: "Home Library",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=800&q=80"
  },
  {
    id: 14,
    title: "Modern Foyer",
    category: "Entrance",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80"
  },
  {
    id: 15,
    title: "Cozy Nook",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600566752734-2a0cd64d8ed4?w=800&q=80"
  }
]

const LatestProjectsCarousel = () => {
  const carouselRef = useRef(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const itemsPerView = {
    mobile: 1,
    tablet: 2,
    desktop: 3
  }

  const getItemsPerView = () => {
    if (typeof window === 'undefined') return itemsPerView.desktop
    if (window.innerWidth < 768) return itemsPerView.mobile
    if (window.innerWidth < 1024) return itemsPerView.tablet
    return itemsPerView.desktop
  }

  const [itemsPerSlide, setItemsPerSlide] = useState(getItemsPerView())

  useEffect(() => {
    const handleResize = () => {
      setItemsPerSlide(getItemsPerView())
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const maxIndex = Math.max(0, projects.length - itemsPerSlide)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
  }

  // Auto-scroll
  useEffect(() => {
    if (isPaused) return
    
    const interval = setInterval(() => {
      nextSlide()
    }, 4000)

    return () => clearInterval(interval)
  }, [isPaused, currentIndex, maxIndex])

  const scrollToIndex = (index) => {
    setCurrentIndex(index)
  }

  return (
    <div 
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Carousel Container */}
      <div 
        ref={carouselRef}
        className="overflow-hidden"
      >
        <div 
          className="flex transition-transform duration-500 ease-out"
          style={{
            transform: `translateX(-${currentIndex * (100 / itemsPerSlide)}%)`,
          }}
        >
          {projects.map((project) => (
            <div
              key={project.id}
              className="flex-shrink-0 px-2"
              style={{ width: `${100 / itemsPerSlide}%` }}
            >
              <div className="card-hover group cursor-pointer">
                {/* Image */}
                <div className="relative overflow-hidden rounded-sm aspect-[4/5] mb-4">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="image-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* View Project Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <span className="px-6 py-2 bg-white/90 text-text-charcoal text-sm tracking-wider">
                      View Project
                    </span>
                  </div>
                </div>

                {/* Project Info */}
                <div className="text-center">
                  <p className="text-xs text-accent-gold tracking-wider uppercase mb-1">
                    {project.category}
                  </p>
                  <h3 className="text-lg font-heading text-text-charcoal">
                    {project.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10
                   w-10 h-10 flex items-center justify-center
                   bg-white shadow-lg text-text-charcoal rounded-full
                   hover:bg-accent-gold hover:text-white transition-all duration-300"
        aria-label="Previous projects"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10
                   w-10 h-10 flex items-center justify-center
                   bg-white shadow-lg text-text-charcoal rounded-full
                   hover:bg-accent-gold hover:text-white transition-all duration-300"
        aria-label="Next projects"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots Indicator */}
      <div className="flex justify-center gap-2 mt-8">
        {Array.from({ length: maxIndex + 1 }).map((_, index) => (
          <button
            key={index}
            onClick={() => scrollToIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? 'bg-accent-gold w-8'
                : 'bg-primary-taupe hover:bg-accent-gold/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export default LatestProjectsCarousel
