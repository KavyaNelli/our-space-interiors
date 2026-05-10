import { useState, useEffect, useCallback } from 'react'
import EnquiryForm from './EnquiryForm'

const EnquiryPopupModal = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    // Check if popup was already shown in this session
    const popupShown = sessionStorage.getItem('kasabella_popup_shown')
    
    if (popupShown) {
      return
    }

    // Show popup after 50 seconds
    const timer = setTimeout(() => {
      setIsMounted(true)
      sessionStorage.setItem('kasabella_popup_shown', 'true')
    }, 50000)

    return () => clearTimeout(timer)
  }, [])

  // Handle enter animation after mount
  useEffect(() => {
    if (isMounted) {
      // Small delay to ensure DOM is ready for transition
      const rafId = requestAnimationFrame(() => {
        setIsOpen(true)
      })
      return () => cancelAnimationFrame(rafId)
    }
  }, [isMounted])

  const handleClose = useCallback(() => {
    setIsOpen(false)
    // Unmount after exit animation completes
    setTimeout(() => {
      setIsMounted(false)
    }, 300)
  }, [])

  // Handle backdrop click
  const handleBackdropClick = useCallback((e) => {
    if (e.target === e.currentTarget) {
      handleClose()
    }
  }, [handleClose])

  // Don't render if not mounted
  if (!isMounted) return null

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ backgroundColor: 'rgba(31, 26, 23, 0.5)', backdropFilter: 'blur(4px)' }}
        onClick={handleBackdropClick}
        aria-hidden={!isOpen}
      />

      {/* Modal */}
      <div 
        className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 
                   w-[95%] max-w-md shadow-2xl 
                   transition-all duration-300 ${
                     isOpen 
                       ? 'opacity-100 scale-100 pointer-events-auto' 
                       : 'opacity-0 scale-95 pointer-events-none'
                   }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-title"
        style={{ 
          backgroundColor: '#FFFDF9',
          borderRadius: '10px',
          border: '1px solid #E8DCCB'
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5" style={{ borderBottom: '1px solid #E8DCCB' }}>
          <h3 id="popup-title" className="text-lg font-heading" style={{ color: '#2B221C' }}>
            Get Free Consultation
          </h3>
          <button
            onClick={handleClose}
            className="w-8 h-8 flex items-center justify-center transition-colors duration-300"
            style={{ color: '#8A8076' }}
            aria-label="Close popup"
            type="button"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="p-4">
          <p className="text-sm text-text-warmgray mb-4">
            Ready to transform your space? Fill in your details and our team will get back to you shortly.
          </p>
          
          <EnquiryForm isPopup={true} onClose={handleClose} />
        </div>

        {/* Decorative corner accent */}
        <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent-gold/10 -translate-y-1/2 translate-x-1/2 rotate-45" />
        </div>
      </div>
    </>
  )
}

export default EnquiryPopupModal
