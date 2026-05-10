const SectionTitle = ({ 
  title, 
  subtitle, 
  alignment = 'center',
  light = false 
}) => {
  const alignmentClasses = {
    center: 'text-center',
    left: 'text-left',
    right: 'text-right'
  }

  return (
    <div className={`mb-12 ${alignmentClasses[alignment]}`}>
      {subtitle && (
        <p className="text-sm tracking-[0.3em] uppercase mb-3 text-accent-gold">
          {subtitle}
        </p>
      )}
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-heading ${
        light ? 'text-white' : ''
      }`} style={{ color: '#2F241C' }}>
        {title}
      </h2>
      <div className={`h-0.5 bg-accent-gold mt-5 ${
        alignment === 'center' ? 'mx-auto w-16' : 
        alignment === 'left' ? 'w-16' : 'ml-auto w-16'
      }`} />
    </div>
  )
}

export default SectionTitle
