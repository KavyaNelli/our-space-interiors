import { useState, useEffect } from 'react'
import Header from '../components/Header'
import BorderedStatementBox from '../components/BorderedStatementBox'
import HeroCarousel from '../components/HeroCarousel'
import ExpertiseSection from '../components/ExpertiseSection'
import ServicesSection from '../components/ServicesSection'
import SectionTitle from '../components/SectionTitle'
import ProcessFlow from '../components/ProcessCard'
import EnquiryForm from '../components/EnquiryForm'
import BrandMarquee from '../components/BrandMarquee'
import Footer from '../components/Footer'
import FloatingActionButtons from '../components/FloatingActionButtons'
import EnquiryPopupModal from '../components/EnquiryPopupModal'
import WhyChooseUs from '../components/WhyChooseUs'
import WarrantyCoverage from '../components/WarrantyCoverage'
import PaymentStructure from '../components/PaymentStructure'

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FAF7F2' }}>
      <Header />
      
      {/* Main Content */}
      <main>
        {/* Tagline Section */}
        <section className="pt-32 md:pt-36 pb-2">
          <div className="container-custom px-4 md:px-8">
            <p className="text-center text-xs font-body tracking-widest" style={{ color: '#475569' }}>
              We Kraft Your Dreams
            </p>
            <div className="elegant-divider max-w-md mx-auto mt-2" />
          </div>
        </section>

        {/* Section 1: Bordered Statement Box - Reduced space */}
        <section className="py-4">
          <BorderedStatementBox />
        </section>

        {/* Section 2: Hero Showcase Carousel */}
        <section>
          <HeroCarousel />
        </section>

        {/* Section 3: Our Expertise - Residential & Commercial */}
        <ExpertiseSection />

        {/* Section 4: Service Scope */}
        <ServicesSection />

        {/* Section: Why Choose Us */}
        <WhyChooseUs />

        {/* Section: Process Flow - 6 Step Process */}
        <section className="py-12 md:py-16" style={{ backgroundColor: '#E8E0D5' }}>
          <div className="container-custom">
            <SectionTitle 
              title="Our Process" 
              subtitle="6-Step Process"
              alignment="center"
            />
            
            <ProcessFlow />
          </div>
        </section>

        {/* Section: Warranty Coverage */}
        <WarrantyCoverage />

        {/* Section: Payment Structure */}
        <PaymentStructure />

        {/* Section: Latest Projects - Hidden for now */}
        {/* <section id="projects" className="section-padding">
          <div className="container-custom">
            <SectionTitle 
              title="Our Latest Projects" 
              subtitle="Our Recent Work"
              alignment="center"
            />
            
            <LatestProjectsCarousel />
          </div>
        </section> */}

        {/* Section: We Shop At - Hidden for now */}
        {/* <section className="section-padding">
          <div className="container-custom">
            <SectionTitle 
              title="We Shop At" 
              subtitle="Our Trusted Partners"
              alignment="center"
            />
            
            <VendorLogosGrid />
          </div>
        </section> */}

        {/* Section: Brand Marquee - Always visible */}
        <BrandMarquee />

        {/* Section: Enquiry Form - Always visible */}
        <section id="enquiry" className="py-12 md:py-16" style={{ backgroundColor: '#FAF7F2' }}>
          <div className="container-custom">
            <div className="max-w-[700px] mx-auto">
              <SectionTitle 
                title="Book Your Free Design Consultation" 
                subtitle="Let's Discuss Your Project"
                alignment="center"
              />
              
              <div
                className="p-6 md:p-10"
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #D4CFC7',
                  borderRadius: '12px',
                  boxShadow: '0 12px 28px rgba(15, 23, 42, 0.08)'
                }}
              >
                <EnquiryForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Action Buttons */}
      <FloatingActionButtons />

      {/* Timed Enquiry Popup */}
      <EnquiryPopupModal />
    </div>
  )
}

export default Home
