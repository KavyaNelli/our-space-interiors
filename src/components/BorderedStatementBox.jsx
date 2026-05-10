const BorderedStatementBox = ({ text }) => {
  return (
    <div className="w-full max-w-3xl mx-auto px-4">
      <div 
        className="border p-8 md:p-12 rounded-sm"
        style={{ 
          borderColor: '#DED2C2', 
          backgroundColor: 'rgba(247, 241, 232, 0.5)' 
        }}
      >
        <p 
          className="text-center text-lg md:text-xl font-elegant leading-relaxed italic"
          style={{ color: '#6F6257' }}
        >
          {text || "Where elegant design meets timeless comfort. We craft spaces that reflect your unique personality and transform houses into dream homes."}
        </p>
      </div>
    </div>
  )
}

export default BorderedStatementBox
