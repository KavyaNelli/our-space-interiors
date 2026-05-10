import { useState, useEffect } from 'react'

const Header = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'py-3 shadow-[0_2px_12px_rgba(15,23,42,0.08)]'
          : 'py-3'
      }`}
      style={{
        backgroundColor: '#FAF7F2',
        borderBottom: '1px solid #D4CFC7'
      }}
    >
      <div className="container-custom flex items-center justify-between px-4 md:px-8">
        {/* Logo & Brand */}
        <div className="flex items-center">
<img 
  src="/our space.PNG" 
  alt="Our Space Interiors Logo" 
  className="h-24 w-auto object-contain"
  style={{ filter: 'brightness(0.95) contrast(1.1) sepia(0.1) hue-rotate(-10deg)' }}
/>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center">
          <button
            onClick={() => scrollToSection('enquiry')}
            className="font-semibold rounded-[4px] transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
            style={{
              backgroundColor: '#D4AF37',
              color: 'white',
              padding: '12px 24px'
            }}
          >
            Book Free Consultation
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => scrollToSection('enquiry')}
          className="md:hidden font-semibold text-xs py-2 px-4 rounded-[4px]"
          style={{
            backgroundColor: '#D4AF37',
            color: 'white'
          }}
        >
          Enquire
        </button>
      </div>

    </header>
  )
}

export default Header
