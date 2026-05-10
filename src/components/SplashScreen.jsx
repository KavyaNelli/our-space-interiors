import { useState, useEffect } from 'react'

const SplashScreen = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true)
  const [sparkles, setSparkles] = useState([])

  // Generate random sparkles
  useEffect(() => {
    const newSparkles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 2}s`,
      size: Math.random() * 4 + 2,
    }))
    setSparkles(newSparkles)
  }, [])

  // Handle splash screen exit
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
      setTimeout(() => {
        onComplete()
      }, 500)
    }, 2500)

    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-subtle-navy
                  transition-opacity duration-500 ease-in-out ${
                    isVisible ? 'opacity-100' : 'opacity-0'
                  }`}
    >
      {/* Sparkles */}
      {sparkles.map((sparkle) => (
        <div
          key={sparkle.id}
          className="absolute animate-sparkle"
          style={{
            left: sparkle.left,
            top: sparkle.top,
            animationDelay: sparkle.delay,
            width: sparkle.size,
            height: sparkle.size,
            borderRadius: '50%',
            backgroundColor: '#C9A962',
            boxShadow: '0 0 6px #C9A962, 0 0 12px #C9A962',
          }}
        />
      ))}

      {/* Glow effect behind text */}
      <div className="absolute w-96 h-40 bg-accent-gold/20 rounded-full blur-3xl animate-glow" />

        {/* Brand name */}
        <div className="relative z-10 text-center px-4">
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl font-heading text-white tracking-wider
                       animate-fade-in"
            style={{
              textShadow: '0 0 40px rgba(201, 169, 98, 0.5)',
            }}
          >
            OUR SPACE
          </h1>
          <h2 
            className="mt-2 text-xl md:text-2xl font-elegant text-accent-gold tracking-widest
                       gold-shimmer bg-clip-text text-transparent animate-fade-in"
            style={{ animationDelay: '0.3s' }}
          >
            INTERIORS
          </h2>
        
        {/* Tagline */}
        <p 
          className="mt-6 text-sm md:text-base font-body text-white/70 tracking-wider
                     animate-fade-in"
          style={{ animationDelay: '0.6s' }}
        >
          We Kraft Your Dreams
        </p>
      </div>

      {/* Loading indicator */}
      <div 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-fade-in"
        style={{ animationDelay: '1s' }}
      >
        <div className="w-24 h-0.5 bg-white/20 rounded-full overflow-hidden">
          <div className="h-full bg-accent-gold animate-shimmer" style={{ width: '100%' }} />
        </div>
      </div>
    </div>
  )
}

export default SplashScreen
