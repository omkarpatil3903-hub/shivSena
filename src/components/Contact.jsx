import React from 'react';
import { FiPhone, FiMail, FiMapPin, FiClock, FiMessageCircle, FiSend } from 'react-icons/fi';
import { motion } from 'framer-motion';
import Card from './ui/Card.jsx';
import Button from './ui/Button.jsx';
import SectionHeader from './ui/SectionHeader.jsx';
import Container from './ui/Container.jsx';

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    alert(`धन्यवाद ${data.name}! आम्ही लवकरच तुमच्याशी संपर्क साधू.`);
    e.currentTarget.reset();
  };

  return (
    <section id="contact" className="py-8 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-br from-slate-50 to-orange-50/30 scroll-mt-16" aria-labelledby="contact-heading">
      <Container>
        <SectionHeader
          id="contact-heading"
          title="संपर्क"
          subtitle="आम्हाला संपर्क करा आणि आम्ही लवकरच प्रतिसाद देऊ"
        />
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <Card variant="elevated">
              <Card.Body padding="lg">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <FiMessageCircle className="w-6 h-6 text-orange-600" />
                संपर्क माहिती
              </h3>
              <div className="space-y-4">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="flex items-start gap-4 p-3 rounded-lg hover:bg-orange-50 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0">
                    <FiPhone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">फोन</h4>
                    <a href="tel:+919876543210" className="text-slate-600 hover:text-orange-600 transition-colors">+91 98765 43210</a>
                  </div>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="flex items-start gap-4 p-3 rounded-lg hover:bg-orange-50 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0">
                    <FiMail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">ईमेल</h4>
                    <a href="mailto:contact@chandradeepnarake.com" className="text-slate-600 hover:text-orange-600 transition-colors">contact@chandradeepnarake.com</a>
                  </div>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="flex items-start gap-4 p-3 rounded-lg hover:bg-orange-50 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0">
                    <FiMapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">पत्ता</h4>
                    <p className="text-slate-600">कोल्हापूर, महाराष्ट्र</p>
                  </div>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="flex items-start gap-4 p-3 rounded-lg hover:bg-orange-50 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0">
                    <FiClock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">कार्याचे वेळ</h4>
                    <p className="text-slate-600">सोमवार - शनिवार: सकाळी २ ते संध्याकाळी ६</p>
                  </div>
                </motion.div>
              </div>
              </Card.Body>
            </Card>
            {/* Future Plans Section */}
            <Card variant="elevated" className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
              <Card.Body padding="lg">
              <h3 className="text-2xl font-bold text-orange-900 mb-4">भविष्यातील योजना</h3>
              <p className="text-slate-700 leading-relaxed">
                भविष्यामध्ये आपल्या प्रभागाचा सर्वांगीण विकास व्हावा या दृष्टीने अनेक योजनांचे नियोजन केले आहे. 
                शिक्षण, आरोग्य, पायाभूत सुविधा आणि रोजगार निर्मिती यावर विशेष भर देण्यात येईल.
              </p>
              </Card.Body>
            </Card>
          </motion.div>
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card variant="elevated">
              <form onSubmit={handleSubmit}>
                <Card.Body padding="lg">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <FiSend className="w-6 h-6 text-orange-600" />
                संदेश पाठवा
              </h3>
            <div className="grid gap-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">नाव</label>
                  <input id="name" name="name" required className="w-full rounded-lg border-2 border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500" aria-required="true" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">फोन</label>
                  <input id="phone" type="tel" name="phone" required className="w-full rounded-lg border-2 border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500" aria-required="true" />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">ईमेल</label>
                <input id="email" type="email" name="email" required className="w-full rounded-lg border-2 border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500" aria-required="true" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">संदेश</label>
                <textarea id="message" name="message" rows="5" required className="w-full rounded-lg border-2 border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500" aria-required="true" />
              </div>
              <div>
                <Button type="submit" variant="primary" size="lg" fullWidth>
                  संदेश पाठवा
                </Button>
              </div>
            </div>
                </Card.Body>
              </form>
            </Card>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
