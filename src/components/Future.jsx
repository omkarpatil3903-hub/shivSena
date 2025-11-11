import React from 'react';
import { FiCheckCircle, FiDroplet, FiTruck, FiHeart, FiBook, FiBriefcase, FiUsers, FiZap, FiSmartphone } from 'react-icons/fi';
import { motion } from 'framer-motion';
import Card from './ui/Card.jsx';
import SectionHeader from './ui/SectionHeader.jsx';
import Container from './ui/Container.jsx';

const futurePlans = [
  { text: 'प्रत्येक गावात शुद्ध पिण्याच्या पाण्याची सोय', icon: FiDroplet, category: 'पायाभूत सुविधा' },
  { text: 'सर्व रस्त्यांचे डांबरीकरण', icon: FiTruck, category: 'पायाभूत सुविधा' },
  { text: 'प्रत्येक गावात प्राथमिक आरोग्य केंद्र', icon: FiHeart, category: 'आरोग्य' },
  { text: 'शाळांमध्ये आधुनिक सुविधा', icon: FiBook, category: 'शिक्षण' },
  { text: 'युवकांसाठी रोजगार निर्मिती', icon: FiBriefcase, category: 'रोजगार' },
  { text: 'शेतकऱ्यांसाठी कृषी प्रशिक्षण केंद्र', icon: FiUsers, category: 'शेती' },
  { text: 'महिलांसाठी स्वयंरोजगार योजना', icon: FiUsers, category: 'रोजगार' },
  { text: 'क्रीडा संकुलांचा विकास', icon: FiCheckCircle, category: 'क्रीडा' },
  { text: 'सौर ऊर्जा प्रकल्प', icon: FiZap, category: 'पर्यावरण' },
  { text: 'डिजिटल साक्षरता कार्यक्रम', icon: FiSmartphone, category: 'तंत्रज्ञान' }
];

export default function Future() {
  return (
    <section id="future" className="py-8 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-br from-blue-50/30 to-slate-50 scroll-mt-16">
      <Container>
        <SectionHeader
          title="भविष्य योजना"
          subtitle="भविष्यामध्ये आपल्या प्रभागाचा सर्वांगीण विकास व्हावा या दृष्टीने काही योजनांचे नियोजन"
        />
        {/* Future Plans Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {futurePlans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card variant="elevated" hoverable className="group h-full">
                <Card.Body padding="lg">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-colors">
                      <plan.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full mb-2">
                        {plan.category}
                      </span>
                      <p className="text-slate-700 font-medium leading-relaxed">{plan.text}</p>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Commitment Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <Card variant="elevated" className="bg-gradient-to-r from-orange-50 to-amber-50 border-l-4 border-orange-600">
            <Card.Body padding="xl">
              <blockquote className="text-center">
                <p className="text-xl text-slate-700 italic mb-4">
                  "प्रभागाच्या सर्वांगीण विकासासाठी आणि प्रत्येक नागरिकाच्या समृद्धीसाठी आम्ही वचनबद्ध आहोत."
                </p>
                <footer className="text-orange-600 font-bold text-lg">
                  - चंद्रदीप नारके
                </footer>
              </blockquote>
            </Card.Body>
          </Card>
        </motion.div>
      </Container>
    </section>
  );
}
