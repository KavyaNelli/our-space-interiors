const ProcessCard = ({ step, title, description, image, isLast = false }) => {
  return (
    <div className="relative flex flex-col items-center group">
      {/* Image Container */}
      <div className="relative w-full h-48 mb-6 overflow-hidden rounded-lg">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          style={{ filter: 'sepia(20%) saturate(80%)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="text-center max-w-xs px-4">
        <h3 className="text-xl font-heading mb-3" style={{ color: '#2F241C' }}>
          {title}
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: '#6F6257' }}>
          {description}
        </p>
      </div>


    </div>
  )
}

const ProcessFlow = () => {
  const steps = [
    {
      step: 1,
      title: "Understanding Needs",
      description: "Deep client consultation and research.",
      image: "/client_consultation.jpg"
    },
    {
      step: 2,
      title: "Directional Blueprint",
      description: "Developing key design principles and spatial flow.",
      image: "/3d_modelling.jpg"
    },
    {
      step: 3,
      title: "Experiencing the Design",
      description: "Hyper-realistic renders and virtual walkthroughs.",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80"
    },
    {
      step: 4,
      title: "Informed Financial Control",
      description: "Itemized budgeting and client approval.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80"
    },
    {
      step: 5,
      title: "Crafting the Space",
      description: "Precision construction and finish installation.",
      image: "/kitchen_installation.jpg"
    },
    {
      step: 6,
      title: "Final Satisfaction",
      description: "Final quality check and key exchange.",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80"
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-8 lg:gap-6">
      {steps.map((item, index) => (
        <ProcessCard
          key={item.step}

          title={item.title}
          description={item.description}
          image={item.image}
          isLast={index === steps.length - 1}
        />
      ))}
    </div>
  )
}

export default ProcessFlow
