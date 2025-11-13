import React, { useState } from "react";
import { ChevronRightIcon } from "../components/icons/Icons";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitStatus, setSubmitStatus] = useState(null); // "success" | "error" | null

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus(null);

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Failed to send message");
      }

      // success
      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });

      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (err) {
      console.error("Contact form error:", err);
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  return (
    <div className="bg-white">
      {/* Breadcrumbs */}
      <div className="container mx-auto px-4 py-8">
        <nav className="flex items-center text-gray-500 text-sm mb-8">
          <span className="cursor-pointer hover:text-primary">Home</span>
          <ChevronRightIcon />
          <span className="font-semibold text-primary">Contact Us</span>
        </nav>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-accent py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-4">
            Get In Touch
          </h1>
          <p className="text-xl text-gray-100">
            We'd love to hear from you. Send us a message and we'll respond as
            soon as possible.
          </p>
        </div>
      </section>

      {/* Contact Info & Form Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Contact Information */}
          <div className="md:col-span-1 space-y-8">
            {/* Address */}
            <div className="bg-secondary rounded-lg p-8">
              <h3 className="text-2xl font-serif font-bold text-white mb-4">
                Address
              </h3>
              <p className="text-gray-300">
                LuxeLane Headquarters
                <br />
                123 Fashion Avenue
                <br />
                New York, NY 10001
                <br />
                United States
              </p>
            </div>

            {/* Phone */}
            <div className="bg-secondary rounded-lg p-8">
              <h3 className="text-2xl font-serif font-bold text-white mb-4">
                Phone
              </h3>
              <p className="text-gray-300 mb-2">
                <span className="font-semibold">Main:</span> +1 (212) 555-0147
              </p>
              <p className="text-gray-300">
                <span className="font-semibold">Support:</span> +1 (212) 555-0148
              </p>
            </div>

            {/* Email */}
            <div className="bg-secondary rounded-lg p-8">
              <h3 className="text-2xl font-serif font-bold text-white mb-4">
                Email
              </h3>
              <p className="text-gray-300 mb-2">
                <span className="font-semibold">General:</span>
                <br />
                hello@luxelane.com
              </p>
              <p className="text-gray-300">
                <span className="font-semibold">Support:</span>
                <br />
                support@luxelane.com
              </p>
            </div>

            {/* Hours */}
            <div className="bg-secondary rounded-lg p-8">
              <h3 className="text-2xl font-serif font-bold text-white mb-4">
                Business Hours
              </h3>
              <p className="text-gray-300 mb-2">
                <span className="font-semibold">Monday - Friday:</span> 9:00 AM
                - 6:00 PM EST
              </p>
              <p className="text-gray-300 mb-2">
                <span className="font-semibold">Saturday:</span> 10:00 AM - 4:00
                PM EST
              </p>
              <p className="text-gray-300">
                <span className="font-semibold">Sunday:</span> Closed
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-lg border-2 border-gray-200 p-8 md:p-12">
              <h2 className="text-3xl font-serif font-bold text-primary mb-8">
                Send us a Message
              </h2>

              {submitStatus === "success" && (
                <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                  Thank you for your message! We'll get back to you soon.
                </div>
              )}

              {submitStatus === "error" && (
                <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                  Something went wrong. Please try again later.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                      placeholder="John Doe"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                      placeholder="How can we help?"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent resize-none"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-accent hover:bg-accent-hover text-primary font-bold py-3 px-6 rounded-md transition-colors duration-300"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-serif font-bold text-primary text-center mb-8">
            Find Us
          </h2>
          <div className="rounded-lg overflow-hidden shadow-lg h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.1234567890!2d-74.0!3d40.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a20c20c20c1%3A0x1234567890abcdef!2s123%20Fashion%20Avenue%2C%20New%20York%2C%20NY%2010001!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="LuxeLane Location"
            ></iframe>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <h2 className="text-4xl font-serif font-bold text-center text-primary mb-12">
          Frequently Asked Questions
        </h2>

        <div className="max-w-3xl mx-auto space-y-6">
          {[
            {
              question: "What is your return policy?",
              answer:
                "We offer a 30-day money-back guarantee on all purchases. Items must be in original condition with all packaging intact.",
            },
            {
              question: "How long does shipping take?",
              answer:
                "Standard shipping takes 5-7 business days. Express shipping (2-3 business days) is available for an additional fee.",
            },
            {
              question: "Do you ship internationally?",
              answer:
                "Yes! We ship to over 40 countries worldwide. International shipping costs and times vary by location.",
            },
            {
              question: "How can I track my order?",
              answer:
                "You'll receive a tracking number via email once your order ships. Use this to track your package on the carrier's website.",
            },
            {
              question: "Do you offer gift wrapping?",
              answer:
                "Absolutely! Premium gift wrapping is available for $5 per item at checkout.",
            },
          ].map((faq, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-lg font-semibold text-primary mb-2">
                {faq.question}
              </h3>
              <p className="text-gray-700">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary to-accent py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
            Still have questions?
          </h2>
          <p className="text-xl text-gray-100 mb-8">
            Our customer support team is here to help. Don't hesitate to reach
            out!
          </p>
          <button className="bg-white text-primary font-bold py-3 px-8 rounded-md hover:bg-gray-100 transition-colors">
            Email Us Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
