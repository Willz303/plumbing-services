
import React, { useState } from 'react';
import type { CompanyProfile, Service, Review } from './types';
import { Icon } from './components/IconComponents';

// --- STATIC COMPANY DATA ---
const companyProfile: CompanyProfile = {
  companyName: "A. Plumbing & Building Services",
  tagline: "Your Local 24/7 Plumbing & Building Experts",
  contact: {
    phone: "07577 301213",
    email: "info@aplumbingandbuildingservices.com",
    address: "Servicing the Greater London area",
  },
  about: "A. Plumbing & Building Services is a local, independent business specialising in plumbing & heating. I am a fully trained engineer that started off as an apprentice for Hammersmith & Fulham Council. With over 15 years of 24hr call outs, general maintenance and installation experience, I decided to start this company. Now fully operational the company contracts for the council, housing associations, landlords, private home owners and major contractors on and off site. Based in West London but open to cover most of Greater London. We can cater to all your plumbing & heating needs as well as a range of other building work.",
  services: [
    { name: 'Emergency Plumbing', description: '24/7 call-out service for leaks, bursts, and blockages. Fast and reliable response.', icon: 'bolt' },
    { name: 'Boiler Installation & Repair', description: 'Expert installation, servicing, and repair of all major boiler brands for optimal heating.', icon: 'wrench' },
    { name: 'Bathroom Fitting', description: 'Complete bathroom renovation services, from design to installation of suites, showers, and tiling.', icon: 'tap' },
    { name: 'Heating Systems', description: 'Central heating installation and maintenance, radiator fitting, and power flushing.', icon: 'pipe' },
    { name: 'General Building Work', description: 'A range of building services including plastering, tiling, and small construction jobs.', icon: 'brick' },
    { name: 'Roofing & Gutters', description: 'Repair and maintenance of roofing, guttering, and drainage systems to protect your property.', icon: 'roof' },
  ],
  reviews: [
    { customerName: 'Sarah J.', rating: 5, comment: 'Called them for an emergency leak and they arrived within the hour. Professional, fast, and fixed the problem. Highly recommend!', date: 'August 2024' },
    { customerName: 'Mark T.', rating: 5, comment: 'Fantastic job on our new bathroom. The finish is excellent and the team was tidy and respectful throughout the project.', date: 'July 2024' },
    { customerName: 'David L.', rating: 5, comment: 'Had a new boiler fitted. The engineer was knowledgeable and explained everything clearly. Very happy with the service.', date: 'July 2024' },
    { customerName: 'Emily R.', rating: 5, comment: 'Reliable and fair pricing. Have used them for a few small jobs now and they are always my first call.', date: 'June 2024' },
  ],
};

const socialLinks = {
  instagram: 'https://www.instagram.com/a.plumbingandbuilding/',
  twitter: 'https://x.com/Checkatrade',
  facebook: 'https://www.facebook.com/VettedLtd'
};

const openingHours = [
    { day: 'Monday', hours: 'Open 24 hours' },
    { day: 'Tuesday', hours: 'Open 24 hours' },
    { day: 'Wednesday', hours: 'Open 24 hours' },
    { day: 'Thursday', hours: 'Open 24 hours' },
    { day: 'Friday', hours: 'Open 24 hours' },
    { day: 'Saturday', hours: 'Open 24 hours' },
    { day: 'Sunday', hours: 'Open 24 hours' },
];

const accreditations = [
  { name: 'Gas Safe Register' },
  { name: 'Kamco' },
  { name: 'NVQ' },
  { name: 'UKAS' },
  { name: 'bpec Certification Ltd' },
];


const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  return (
    <div className="flex items-center">
      {[...Array(5)].map((_, i) => (
        <Icon key={i} name="star" className={`w-5 h-5 ${i < rating ? 'text-brand-gold' : 'text-gray-300'}`} />
      ))}
    </div>
  );
};

const QuoteModal: React.FC<{ isOpen: boolean; onClose: () => void; phone: string }> = ({ isOpen, onClose, phone }) => {
    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Thank you for your request! We will get back to you shortly.');
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-2xl p-6 md:p-8 w-full max-w-lg relative" onClick={(e) => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
                <h2 className="text-2xl font-bold text-brand-blue-dark mb-2">Request a Quote</h2>
                <p className="text-gray-600 mb-6">Fill out the form below or call us directly for an immediate response.</p>
                
                <a href={`tel:${phone.replace(/\s/g, '')}`} className="w-full flex items-center justify-center bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-md mb-6">
                    <Icon name="phone" className="w-5 h-5 mr-3"/>
                    Call Now: {phone}
                </a>

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                        <input type="text" placeholder="Your Name" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-brand-blue focus:border-brand-blue" />
                        <input type="email" placeholder="Your Email" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-brand-blue focus:border-brand-blue" />
                    </div>
                    <div className="mb-4">
                        <input type="tel" placeholder="Your Phone Number" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-brand-blue focus:border-brand-blue" />
                    </div>
                    <div className="mb-4">
                        <textarea placeholder="Tell us about your project..." rows={4} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-brand-blue focus:border-brand-blue"></textarea>
                    </div>
                    <div className="mb-6">
                        <label htmlFor="callback-time" className="block text-sm font-medium text-gray-700 mb-1">Latest date/time for a response?</label>
                        <input type="datetime-local" id="callback-time" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-brand-blue focus:border-brand-blue" />
                    </div>
                    <button type="submit" className="w-full bg-brand-gold hover:bg-brand-gold-dark text-white font-bold py-3 px-6 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-md">
                        Submit Request
                    </button>
                </form>
            </div>
        </div>
    );
};

const Header: React.FC<{ profile: CompanyProfile; onQuoteRequest: () => void }> = ({ profile, onQuoteRequest }) => (
  <header className="bg-white shadow-lg">
    <div className="container mx-auto px-6 py-4">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center mb-4 md:mb-0">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-brand-blue-light">{profile.companyName}</h1>
            <p className="text-gray-600 text-lg">{profile.tagline}</p>
          </div>
        </div>
        <div className="flex items-center space-x-6">
          <div className="text-right">
            <a href={`tel:${profile.contact.phone.replace(/\s/g, '')}`} className="flex items-center justify-end text-lg text-brand-blue-dark hover:text-brand-gold">
              <Icon name="phone" className="w-5 h-5 mr-2"/>
              {profile.contact.phone}
            </a>
            <span className="text-gray-500 text-sm">Call us 24/7 for a free quote</span>
          </div>
          <button onClick={onQuoteRequest} className="bg-brand-gold hover:bg-brand-gold-dark text-white font-bold py-3 px-6 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-md">
            Request Quote
          </button>
        </div>
      </div>
    </div>
  </header>
);

const Section: React.FC<{ title: string; children: React.ReactNode, className?: string }> = ({ title, children, className }) => (
    <section className={`py-12 md:py-16 ${className}`}>
        <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center text-brand-blue-dark mb-8">{title}</h2>
            {children}
        </div>
    </section>
)

const About: React.FC<{ text: string }> = ({ text }) => (
  <Section title="About Us" className="bg-gray-50">
    <p className="max-w-3xl mx-auto text-center text-gray-600 text-lg leading-relaxed">
      {text}
    </p>
  </Section>
);

const Services: React.FC<{ services: Service[] }> = ({ services }) => (
  <Section title="Our Services" className="bg-white">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {services.map((service) => (
        <div key={service.name} className="bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
          <div className="flex items-center mb-4">
            <div className="bg-brand-blue text-brand-gold p-3 rounded-full mr-4">
              <Icon name={service.icon} className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-brand-blue-dark">{service.name}</h3>
          </div>
          <p className="text-gray-600">{service.description}</p>
        </div>
      ))}
    </div>
  </Section>
);

const Accreditations: React.FC<{ accreditations: { name: string }[] }> = ({ accreditations }) => (
    <Section title="Accreditations & Awards" className="bg-gray-50">
        <div className="flex flex-wrap justify-center gap-4">
            {accreditations.map(acc => (
                <div key={acc.name} className="bg-white rounded-full shadow-sm px-6 py-3">
                    <p className="font-semibold text-gray-700 text-center">{acc.name}</p>
                </div>
            ))}
        </div>
    </Section>
);

const Reviews: React.FC<{ reviews: Review[] }> = ({ reviews }) => (
  <Section title="Customer Reviews" className="bg-white">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {reviews.map((review, i) => (
        <div key={i} className="bg-gray-50 border-l-4 border-brand-gold p-6 rounded-r-lg shadow-sm">
          <div className="flex justify-between items-start mb-2">
              <div>
                <p className="font-bold text-brand-blue-dark">{review.customerName}</p>
                <p className="text-sm text-gray-500">{review.date}</p>
              </div>
              <StarRating rating={review.rating} />
          </div>
          <p className="text-gray-600 italic">"{review.comment}"</p>
        </div>
      ))}
    </div>
  </Section>
);

const OpeningHours: React.FC = () => (
    <Section title="Opening Hours" className="bg-gray-50">
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
            <ul className="divide-y divide-gray-200">
                {openingHours.map(item => (
                    <li key={item.day} className="py-3 flex justify-between items-center">
                        <span className="font-semibold text-brand-blue-dark">{item.day}</span>
                        <span className="text-green-600 font-bold bg-green-100 px-3 py-1 rounded-full text-sm">{item.hours}</span>
                    </li>
                ))}
            </ul>
        </div>
    </Section>
);


const Contact: React.FC<{ contact: CompanyProfile['contact'] }> = ({ contact }) => (
    <Section title="Get In Touch" className="bg-brand-blue-dark text-white">
        <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-1/2">
                <h3 className="text-2xl font-semibold text-brand-gold mb-4">Contact Information</h3>
                <div className="space-y-4">
                    <div className="flex items-center">
                        <Icon name="phone" className="w-6 h-6 mr-3 text-brand-gold"/>
                        <span className="text-lg">{contact.phone}</span>
                    </div>
                    <div className="flex items-center">
                        <Icon name="email" className="w-6 h-6 mr-3 text-brand-gold"/>
                        <span className="text-lg">{contact.email}</span>
                    </div>
                     <div className="flex items-start">
                        <Icon name="location" className="w-6 h-6 mr-3 text-brand-gold flex-shrink-0 mt-1"/>
                        <span className="text-lg">{contact.address}</span>
                    </div>
                </div>
            </div>
            <div className="w-full md:w-1/2 h-64 md:h-80 rounded-lg overflow-hidden shadow-2xl">
                 <img src="https://picsum.photos/seed/map/800/600" alt="Map placeholder" className="w-full h-full object-cover"/>
            </div>
        </div>
    </Section>
);

const Footer: React.FC<{ companyName: string }> = ({ companyName }) => (
    <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-6 text-center">
             <div className="flex justify-center space-x-6 mb-4">
                <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white"><Icon name="instagram" className="w-7 h-7" /></a>
                <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white"><Icon name="facebook" className="w-7 h-7" /></a>
                <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white"><Icon name="twitter" className="w-7 h-7" /></a>
            </div>
            <p className="text-gray-400">&copy; {new Date().getFullYear()} {companyName}. All Rights Reserved.</p>
        </div>
    </footer>
);

const App: React.FC = () => {
    const [isModalOpen, setModalOpen] = useState(false);

  return (
    <div className="bg-gray-100 font-sans">
      <Header profile={companyProfile} onQuoteRequest={() => setModalOpen(true)} />
      <main>
        <About text={companyProfile.about} />
        <Services services={companyProfile.services} />
        <Accreditations accreditations={accreditations} />
        <Reviews reviews={companyProfile.reviews} />
        <OpeningHours />
        <Contact contact={companyProfile.contact} />
      </main>
      <Footer companyName={companyProfile.companyName} />
      <QuoteModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} phone={companyProfile.contact.phone} />
    </div>
  );
};

export default App;
