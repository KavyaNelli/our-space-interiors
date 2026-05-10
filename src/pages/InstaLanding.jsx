import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const InstaLanding = () => {
  const navigate = useNavigate()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-primary-cream">
      {/* Hero Section */}
      <div className="relative min-h-screen flex flex-col">
        {/* Background with overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80"
            alt="Luxury Interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-subtle-navy/60" />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-12">
          {/* Logo Area */}
          <div className="text-center mb-8 animate-fade-in">
            {/* Placeholder for Logo */}
            <div className="w-32 h-32 mx-auto mb-6 border-2 border-accent-gold/50 rounded-full flex items-center justify-center">
              <span className="text-accent-gold text-xs text-center px-2">
                Logo Placeholder
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading text-white tracking-wider">
              OUR SPACE
            </h1>
            <h2 className="text-xl md:text-2xl font-elegant text-accent-gold tracking-widest mt-1">
              INTERIORS
            </h2>
            <p className="mt-4 text-lg font-body text-white/80 tracking-wide">
              We Kraft Your Dreams
            </p>
          </div>

          {/* Hero Image */}
          <div className="w-full max-w-2xl mb-8 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80"
              alt="Elegant Interior Design"
              className="w-full h-64 md:h-80 lg:h-96 object-cover rounded-sm shadow-2xl"
            />
          </div>

          {/* Brand Statement */}
          <div className="max-w-xl text-center mb-10 animate-slide-up" style={{ animationDelay: '0.5s' }}>
            <p className="text-white/90 text-lg md:text-xl font-elegant leading-relaxed">
              Crafting timeless spaces that reflect your unique vision. 
              Where elegance meets comfort, and dreams become reality.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col md:flex-row gap-4 animate-slide-up" style={{ animationDelay: '0.7s' }}>
            <button
              onClick={() => navigate('/home')}
              className="btn-primary text-center"
            >
              Explore Portfolio
            </button>
            <button
              onClick={() => {
                navigate('/home')
                setTimeout(() => {
                  document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' })
                }, 100)
              }}
              className="btn-outline-gold bg-white/10 backdrop-blur-sm text-white border-white/50 hover:bg-white hover:text-text-charcoal"
            >
              Book Free Consultation
            </button>
          </div>

          {/* Enter Website */}
          <div className="mt-8 animate-fade-in" style={{ animationDelay: '1s' }}>
            <button
              onClick={() => navigate('/home')}
              className="text-white/60 text-sm hover:text-accent-gold transition-colors duration-300"
            >
              or enter website →
            </button>
          </div>
        </div>

        {/* Decorative bottom gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/30 to-transparent" />
      </div>
    </div>
  )
}

export default InstaLanding
