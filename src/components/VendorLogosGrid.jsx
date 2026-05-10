const vendorLogos = [
  { id: 1, name: "Furniture Co" },
  { id: 2, name: "Lighting Studio" },
  { id: 3, name: "Fabrics Ltd" },
  { id: 4, name: "Tile Gallery" },
  { id: 5, name: "Paint Works" },
  { id: 6, name: "Smart Home" },
  { id: 7, name: "Kitchen Systems" },
  { id: 8, name: "Bath Essentials" },
  { id: 9, name: "Decor Hub" },
  { id: 10, name: "Art Collective" }
]

const VendorLogosGrid = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
      {vendorLogos.map((vendor) => (
        <div
          key={vendor.id}
          className="aspect-square flex items-center justify-center 
                     bg-white border border-primary-taupe rounded-sm
                     hover:border-accent-gold/50 hover:shadow-md 
                     transition-all duration-300 cursor-pointer"
        >
          <div className="text-center p-4">
            {/* Placeholder Logo */}
            <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-primary-champagne flex items-center justify-center">
              <span className="text-accent-gold text-[10px]">LOGO</span>
            </div>
            <p className="text-xs text-text-light tracking-wide">{vendor.name}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default VendorLogosGrid
