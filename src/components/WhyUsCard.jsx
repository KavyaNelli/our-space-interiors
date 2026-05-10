const WhyUsCard = ({ title, description, icon }) => {
  return (
    <div className="bg-white p-8 rounded-sm border border-primary-taupe shadow-sm hover:shadow-lg transition-all duration-500">
      {/* Icon Placeholder */}
      <div className="w-12 h-12 mb-6 flex items-center justify-center border border-accent-gold/30 rounded-full">
        {icon || (
          <svg className="w-6 h-6 text-accent-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
          </svg>
        )}
      </div>
      
      <h3 className="text-xl font-heading text-text-charcoal mb-3">
        {title || "Premium Quality"}
      </h3>
      <p className="text-text-warmgray font-body leading-relaxed">
        {description || "We source the finest materials and work with skilled craftsmen to ensure every detail meets our exacting standards."}
      </p>
    </div>
  )
}

export default WhyUsCard
