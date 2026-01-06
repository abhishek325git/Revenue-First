import React, { useState } from 'react';
import { Button } from '../components/Button';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    budget: '',
    timeline: '',
    message: '',
    bookCalendar: false
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, bookCalendar: e.target.checked }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Build email content
    const emailTo = 'abhisheksworkuk@gmail.com';
    const subject = `New Project Request from ${formData.name}${formData.company ? ` - ${formData.company}` : ''}`;
    
    const body = `
New Project Request

--------------------
CONTACT INFORMATION
--------------------
Name: ${formData.name}
Company: ${formData.company || 'Not provided'}
Email: ${formData.email}
Phone: ${formData.phone || 'Not provided'}

--------------------
PROJECT DETAILS
--------------------
Budget Range: ${formData.budget || 'Not specified'}
Timeline: ${formData.timeline || 'Not specified'}
Book Calendar Slot: ${formData.bookCalendar ? 'Yes' : 'No'}

--------------------
MESSAGE
--------------------
${formData.message}

--------------------
Sent from RevenueFirst Contact Form
    `.trim();
    
    // Create mailto link and open it
    const mailtoLink = `mailto:${emailTo}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
    
    // Show success message after a short delay
    setTimeout(() => {
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 500);
  };

  if (submitted) {
    return (
      <div className="pt-32 pb-24 min-h-screen flex items-center justify-center bg-neutral">
        <div className="bg-white p-12 rounded-2xl shadow-xl max-w-xl text-center">
            <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
                <i className="fa-solid fa-check"></i>
            </div>
            <h2 className="text-3xl font-serif font-bold mb-4 text-primary">Request Received!</h2>
            <p className="text-muted mb-8">
                Thanks, {formData.name}. We've sent a confirmation to {formData.email}. 
                {formData.bookCalendar ? " Redirecting you to our calendar..." : " We'll be in touch within 24 hours."}
            </p>
            <Button to="/" variant="outline">Back to Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 md:pt-32 pb-24 bg-neutral">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Contact Info */}
          <div className="lg:w-1/3">
            <h1 className="text-4xl md:text-5xl font-bold font-serif mb-6 text-primary">Let's talk growth.</h1>
            <p className="text-muted text-lg mb-8">
              Fill out the form to book your free conversion audit. We'll analyze your current setup and propose a roadmap.
            </p>

            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                  <i className="fa-solid fa-envelope"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-primary">Email</h4>
                  <p className="text-muted">abhisheksworkuk@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                  <i className="fa-solid fa-phone"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-primary">Phone</h4>
                  <p className="text-muted">+91-9354905230</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-primary">Office</h4>
                  <p className="text-muted">Plot No. 87, Sector 95A, Near IMT Manesar Extension,
Pataudi Road, Gurugram, Haryana – 122505</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200">
                <h4 className="font-bold text-primary mb-2">Book directly?</h4>
                <p className="text-sm text-muted mb-4">Skip the form and schedule a 15-min discovery call.</p>
                <Button variant="outline" fullWidth>Open Calendar</Button>
            </div>
          </div>

          {/* Form */}
          <div className="lg:w-2/3 bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-gray-100">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                  <input required type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                  <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all" placeholder="Acme Inc." />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Work Email *</label>
                  <input required type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all" placeholder="john@acme.com" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all" placeholder="+91 1234567890" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-1">Budget Range</label>
                    <select id="budget" name="budget" value={formData.budget} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all bg-white">
                        <option value="">Select a range</option>
                        <option value="5k-10k">₹20k-₹30k</option>
                        <option value="10k-25k">₹30k-₹50k</option>
                        <option value="25k-50k">₹50k-₹1L</option>
                        <option value="50k+">₹1L+</option>
                    </select>
                 </div>
                 <div>
                    <label htmlFor="timeline" className="block text-sm font-medium text-gray-700 mb-1">Desired Timeline</label>
                    <select id="timeline" name="timeline" value={formData.timeline} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all bg-white">
                        <option value="">Select timeline</option>
                        <option value="ASAP">ASAP (1-2 weeks)</option>
                        <option value="1mo">Within 1 month</option>
                        <option value="3mo">1-3 months</option>
                        <option value="flexible">Flexible</option>
                    </select>
                 </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Project Details *</label>
                <textarea required id="message" name="message" value={formData.message} onChange={handleChange} rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all" placeholder="Tell us about your goals and challenges..."></textarea>
              </div>

              <div className="flex items-center gap-2">
                <input type="checkbox" id="calendar" name="bookCalendar" checked={formData.bookCalendar} onChange={handleCheckbox} className="w-5 h-5 text-accent rounded focus:ring-accent border-gray-300" />
                <label htmlFor="calendar" className="text-sm text-gray-700">Yes, I'd like to book a calendar slot after submitting.</label>
              </div>

              <Button type="submit" fullWidth className="py-4 text-lg">Send Request</Button>
              <p className="text-xs text-center text-gray-400 mt-4">We respect your privacy. No spam, ever.</p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};