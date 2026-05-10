const BrandMarquee = () => {
  const marqueeText = "OUR SPACE INTERIORS • WE KRAFT YOUR DREAMS • "

  return (
    <div className="py-6 overflow-hidden" style={{ backgroundColor: '#1F1A17' }}>
      <div className="flex animate-marquee">
        {/* First set */}
        <div className="flex items-center gap-12 whitespace-nowrap">
          <span className="text-lg md:text-xl font-heading tracking-wider" style={{ color: '#C8A96B' }}>
            {marqueeText}
          </span>
          <span className="text-lg md:text-xl font-heading tracking-wider" style={{ color: '#C8A96B' }}>
            {marqueeText}
          </span>
          <span className="text-lg md:text-xl font-heading tracking-wider" style={{ color: '#C8A96B' }}>
            {marqueeText}
          </span>
          <span className="text-lg md:text-xl font-heading tracking-wider" style={{ color: '#C8A96B' }}>
            {marqueeText}
          </span>
        </div>
        
        {/* Duplicate for seamless loop */}
        <div className="flex items-center gap-12 whitespace-nowrap">
          <span className="text-lg md:text-xl font-heading tracking-wider" style={{ color: '#C8A96B' }}>
            {marqueeText}
          </span>
          <span className="text-lg md:text-xl font-heading tracking-wider" style={{ color: '#C8A96B' }}>
            {marqueeText}
          </span>
          <span className="text-lg md:text-xl font-heading tracking-wider" style={{ color: '#C8A96B' }}>
            {marqueeText}
          </span>
          <span className="text-lg md:text-xl font-heading tracking-wider" style={{ color: '#C8A96B' }}>
            {marqueeText}
          </span>
        </div>
      </div>
    </div>
  )
}

export default BrandMarquee
