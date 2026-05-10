import { useState, useEffect, useRef } from 'react'

const EnquiryForm = ({ isPopup = false, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    requirement: '',
    area: '',
    message: ''
  })

  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState({})
  const formRef = useRef(null)

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number'
    }
    
    if (!formData.requirement) {
      newErrors.requirement = 'Please select a requirement'
    }
    
    if (!formData.area.trim()) {
      newErrors.area = 'Area is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) return

    // Build WhatsApp message
    const requirementText = {
      '1bhk': '1BHK',
      '2bhk': '2BHK',
      '3bhk': '3BHK',
      'villa': 'Villa',
      'commercial': 'Commercial Space',
      'renovation': 'Renovation'
    }[formData.requirement] || formData.requirement

    const message = `Hello, I am interested in interior design services.

*Name:* ${formData.name}
*Phone:* ${formData.phone}
*Requirement:* ${requirementText}
*Area:* ${formData.area} sq ft${formData.message ? `
*Message:* ${formData.message}` : ''}

Please contact me for further discussion.`

    // Open WhatsApp with pre-filled message
    const whatsappUrl = `https://wa.me/917893707632?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')

    setIsSubmitted(true)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  // Clear errors when clicking outside the form
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (formRef.current && !formRef.current.contains(e.target)) {
        setErrors({})
      }
    }

    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  if (isSubmitted) {
    return (
      <div className={`text-center ${isPopup ? 'py-8' : 'py-16'}`}>
        <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-green-100 rounded-full">
          <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-heading mb-2" style={{ color: '#0F172A' }}>Thank You!</h3>
        <p style={{ color: '#475569' }}>
          Your enquiry has been sent via WhatsApp. Our team will contact you shortly.
        </p>
        {isPopup && onClose && (
          <button
            onClick={onClose}
            className="mt-6 px-6 py-2 rounded-[4px] text-white font-medium"
            style={{ backgroundColor: '#D4AF37' }}
          >
            Close
          </button>
        )}
      </div>
    )
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
      {/* Name */}
      <div>
        <label className="block text-sm mb-2" style={{ color: '#475569' }}>Name *</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your full name"
          className={`w-full px-4 py-3.5 border transition-all duration-300 rounded-[6px] focus:outline-none ${
            errors.name ? 'border-red-400' : 'border-[#D4CFC7] focus:border-[#D4AF37]'
          }`}
          style={{
            backgroundColor: '#FFFFFF',
            color: '#0F172A',
            boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.02)'
          }}
        />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
      </div>

      {/* Phone */}
      <div>
        <label className="block text-sm mb-2" style={{ color: '#475569' }}>Phone Number *</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Your phone number"
          className={`w-full px-4 py-3.5 border transition-all duration-300 rounded-[6px] focus:outline-none ${
            errors.phone ? 'border-red-400' : 'border-[#D4CFC7] focus:border-[#D4AF37]'
          }`}
          style={{
            backgroundColor: '#FFFFFF',
            color: '#0F172A',
            boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.02)'
          }}
        />
        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
      </div>

      {/* Requirement */}
      <div>
        <label className="block text-sm mb-2" style={{ color: '#475569' }}>Requirement *</label>
        <div className="relative">
          <select
            name="requirement"
            value={formData.requirement}
            onChange={handleChange}
            className={`w-full px-4 py-3.5 border transition-all duration-300 rounded-[6px] focus:outline-none cursor-pointer appearance-none ${
              errors.requirement ? 'border-red-400' : 'border-[#D4CFC7] focus:border-[#D4AF37]'
            }`}
            style={{
              backgroundColor: '#FFFFFF',
              color: '#0F172A',
              boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.02)'
            }}
          >
            <option value="">Select your requirement</option>
            <option value="1bhk">1BHK</option>
            <option value="2bhk">2BHK</option>
            <option value="3bhk">3BHK</option>
            <option value="villa">Villa</option>
            <option value="commercial">Commercial Space</option>
            <option value="renovation">Renovation</option>
          </select>
          {/* Custom dropdown arrow */}
          <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none">
            <svg className="w-4 h-4" style={{ color: '#475569' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
        {errors.requirement && <p className="text-red-500 text-xs mt-1">{errors.requirement}</p>}
      </div>

      {/* Area */}
      <div>
        <label className="block text-sm mb-2" style={{ color: '#475569' }}>Area (sq ft) *</label>
        <input
          type="text"
          name="area"
          value={formData.area}
          onChange={handleChange}
          placeholder="e.g., 1200 sq ft"
          className={`w-full px-4 py-3.5 border transition-all duration-300 rounded-[6px] focus:outline-none ${
            errors.area ? 'border-red-400' : 'border-[#D4CFC7] focus:border-[#D4AF37]'
          }`}
          style={{
            backgroundColor: '#FFFFFF',
            color: '#0F172A',
            boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.02)'
          }}
        />
        {errors.area && <p className="text-red-500 text-xs mt-1">{errors.area}</p>}
      </div>

      {/* Message (Optional - only show in main form) */}
      {!isPopup && (
        <div>
          <label className="block text-sm mb-2" style={{ color: '#475569' }}>Message (Optional)</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us more about your requirements..."
            rows={4}
            className="w-full px-4 py-3.5 border border-[#D4CFC7] transition-all duration-300 rounded-[6px] focus:outline-none focus:border-[#D4AF37] resize-none"
            style={{
              backgroundColor: '#FFFFFF',
              color: '#0F172A',
              boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.02)'
            }}
          />
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full mt-6 font-medium transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
        style={{
          backgroundColor: '#D4AF37',
          color: 'white',
          padding: '14px 32px',
          borderRadius: '6px'
        }}
      >
        Submit Enquiry
      </button>
    </form>
  )
}

export default EnquiryForm
