import React from 'react';
import { ChevronRightIcon } from '../components/icons/Icons';

const AboutPage = () => {
  return (
    <div className="bg-white">
      {/* Breadcrumbs */}
      <div className="container mx-auto px-4 py-8">
        <nav className="flex items-center text-gray-500 text-sm mb-8">
          <span className="cursor-pointer hover:text-primary">Home</span>
          <ChevronRightIcon />
          <span className="font-semibold text-primary">About Us</span>
        </nav>
      </div>

      {/* Hero Section */}
      <section 
        className="h-96 bg-cover bg-center flex items-center" 
        style={{backgroundImage: `url('https://picsum.photos/seed/about-hero/1920/768')`}}
      >
        <div className="container mx-auto px-4 text-left">
          <div className="bg-black bg-opacity-50 p-8 rounded-lg max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white leading-tight mb-4">
              About LuxeLane
            </h1>
            <p className="text-xl text-gray-200">
              Redefining luxury shopping through curated collections and exceptional craftsmanship.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-serif font-bold text-primary mb-6">Our Story</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Founded in 2020, LuxeLane emerged from a passion for bringing timeless elegance and modern design together. We believe that luxury isn't just about price—it's about value, quality, and the experience.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              What started as a small boutique has grown into a curated marketplace where each product is handpicked by our team of experts. Every item in our collection tells a story of craftsmanship and dedication.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Today, LuxeLane serves thousands of customers worldwide, delivering not just products, but an experience that transcends ordinary shopping.
            </p>
          </div>
          <div>
            <img 
              src="https://picsum.photos/seed/about-story/600/400" 
              alt="Our Story" 
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-serif font-bold text-center text-white mb-12">Our Mission & Vision</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <h3 className="text-2xl font-serif font-bold text-primary mb-4">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                To curate and deliver premium lifestyle products that elevate everyday moments into extraordinary experiences. We are committed to:
              </p>
              <ul className="mt-4 space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-accent font-bold mr-3">✓</span>
                  <span>Sourcing only the finest quality products</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent font-bold mr-3">✓</span>
                  <span>Supporting sustainable and ethical practices</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent font-bold mr-3">✓</span>
                  <span>Providing exceptional customer service</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent font-bold mr-3">✓</span>
                  <span>Building a community of discerning consumers</span>
                </li>
              </ul>
            </div>

            {/* Vision */}
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <h3 className="text-2xl font-serif font-bold text-primary mb-4">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                To become the world's most trusted destination for curated luxury lifestyle products. We envision:
              </p>
              <ul className="mt-4 space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-accent font-bold mr-3">✓</span>
                  <span>A global community of luxury enthusiasts</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent font-bold mr-3">✓</span>
                  <span>Innovation in e-commerce experience</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent font-bold mr-3">✓</span>
                  <span>Direct partnerships with artisans worldwide</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent font-bold mr-3">✓</span>
                  <span>Zero-compromise on quality and ethics</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <h2 className="text-4xl font-serif font-bold text-center text-primary mb-12">Our Core Values</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Quality */}
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">✨</span>
            </div>
            <h3 className="text-xl font-semibold text-primary mb-2">Quality First</h3>
            <p className="text-gray-600">
              Every product meets our stringent quality standards and reflects our commitment to excellence.
            </p>
          </div>

          {/* Integrity */}
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🤝</span>
            </div>
            <h3 className="text-xl font-semibold text-primary mb-2">Integrity</h3>
            <p className="text-gray-600">
              Transparent practices, honest communication, and ethical sourcing define our relationships.
            </p>
          </div>

          {/* Innovation */}
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💡</span>
            </div>
            <h3 className="text-xl font-semibold text-primary mb-2">Innovation</h3>
            <p className="text-gray-600">
              We continually evolve our offerings and technology to serve our customers better.
            </p>
          </div>

          {/* Sustainability */}
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🌍</span>
            </div>
            <h3 className="text-xl font-semibold text-primary mb-2">Sustainability</h3>
            <p className="text-gray-600">
              We're committed to minimizing our environmental impact and supporting sustainable practices.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-serif font-bold text-center text-white mb-12">Meet Our Team</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Alexandra Chen', role: 'Founder & CEO', image: 'https://picsum.photos/seed/team1/400/400' },
              { name: 'Marcus Rodriguez', role: 'Head of Curation', image: 'https://picsum.photos/seed/team2/400/400' },
              { name: 'Sophie Laurent', role: 'Customer Experience Director', image: 'https://picsum.photos/seed/team3/400/400' }
            ].map((member, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg text-center">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-primary mb-1">{member.name}</h3>
                  <p className="text-gray-600">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <div>
            <h3 className="text-5xl font-bold text-accent mb-2">25K+</h3>
            <p className="text-gray-700 font-medium">Happy Customers</p>
          </div>
          <div>
            <h3 className="text-5xl font-bold text-accent mb-2">500+</h3>
            <p className="text-gray-700 font-medium">Curated Products</p>
          </div>
          <div>
            <h3 className="text-5xl font-bold text-accent mb-2">40+</h3>
            <p className="text-gray-700 font-medium">Countries Served</p>
          </div>
          <div>
            <h3 className="text-5xl font-bold text-accent mb-2">4.8★</h3>
            <p className="text-gray-700 font-medium">Average Rating</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary to-accent py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">Join the LuxeLane Community</h2>
          <p className="text-xl text-gray-100 mb-8">Experience the difference that quality, integrity, and passion make.</p>
          <button className="bg-white text-primary font-bold py-3 px-8 rounded-md hover:bg-gray-100 transition-colors">
            Explore Our Collection
          </button>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
