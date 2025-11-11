import React from 'react';
import { FiUsers, FiHeart, FiAward, FiTrendingUp } from 'react-icons/fi';
import { motion } from 'framer-motion';
import Card from './ui/Card.jsx';
import SectionHeader from './ui/SectionHeader.jsx';
import Container from './ui/Container.jsx';
import cricketImg from '../assets/images/cricket.jpg';
import YuvakNext2Img from '../assets/images/yuvak-next2.jpg';
import Img from '../assets/images/1.jpg';
import Img1 from '../assets/images/2.jpg';

export default function Women() {
  const stats = [
    { icon: FiUsers, label: 'बचत गट', count: '50+', color: 'bg-pink-100 text-pink-700' },
    { icon: FiHeart, label: 'लाभार्थी', count: '1000+', color: 'bg-purple-100 text-purple-700' },
    { icon: FiAward, label: 'सन्मान कार्यक्रम', count: '25+', color: 'bg-orange-100 text-orange-700' },
    { icon: FiTrendingUp, label: 'योजना', count: '10+', color: 'bg-blue-100 text-blue-700' },
  ];

  return (
    <section id="women" className="py-8 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-br from-pink-50/30 to-slate-50 scroll-mt-16" aria-labelledby="women-heading">
      <Container>
        <SectionHeader
          id="women-heading"
          title="महिला विकास"
          subtitle="महिलांसाठी बचत गट, सांस्कृतिक कार्यक्रम यातून महिलांचा आर्थिक व सामाजिक विकास साधला"
        />


        {/* Photo Gallery */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">फोटो गॅलरी</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0 * 0.1 }}
            >
              <Card variant="elevated" hoverable className="group h-full">
                <div className="relative overflow-hidden">
                  <img
                    src={cricketImg}
                    alt="सन्मान कार्याचा ; स्त्री कर्तृत्वाचा"
                    loading="lazy"
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <Card.Body padding="md" className="bg-gradient-to-br from-pink-50 to-white">
                  <p className="text-slate-700 text-sm leading-relaxed text-center">
                    सन्मान कार्याचा ; स्त्री कर्तृत्वाचा" सोहळ्याची काही क्षणचित्रे
                  </p>
                </Card.Body>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1 * 0.1 }}
            >
              <Card variant="elevated" hoverable className="group h-full">
                <div className="relative overflow-hidden">
                  <img
                    src={YuvakNext2Img}
                    alt="महिलांसाठी पारंपारिक व संस्कुतिक स्पर्धांचे आयोजन"
                    loading="lazy"
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <Card.Body padding="md" className="bg-gradient-to-br from-pink-50 to-white">
                  <p className="text-slate-700 text-sm leading-relaxed text-center">
                    महिलांसाठी पारंपारिक व संस्कुतिक स्पर्धांचे आयोजन
                  </p>
                </Card.Body>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 2 * 0.1 }}
            >
              <Card variant="elevated" hoverable className="group h-full">
                <div className="relative overflow-hidden">
                  <img
                    src={Img}
                    alt="संजय गांधी निराधार व श्रावण बाळ योजने अंतर्गत बँक पासबुक वाटप"
                    loading="lazy"
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <Card.Body padding="md" className="bg-gradient-to-br from-pink-50 to-white">
                  <p className="text-slate-700 text-sm leading-relaxed text-center">
                    संजय गांधी निराधार व श्रावण बाळ योजने अंतर्गत बँक पासबुक वाटप
                  </p>
                </Card.Body>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 3 * 0.1 }}
            >
              <Card variant="elevated" hoverable className="group h-full">
                <div className="relative overflow-hidden">
                  <img
                    src={Img1}
                    alt="वडणगे लक्ष्मि आली घरा योजनेमधून मुलीच्या जन्माचे स्वागत करण्यासाठी प्रसूत झालेल्या मातांना साडी व बालकांना बेबी कीट चे वाटप करण्यात आले"
                    loading="lazy"
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <Card.Body padding="md" className="bg-gradient-to-br from-pink-50 to-white">
                  <p className="text-slate-700 text-sm leading-relaxed text-center">
                    वडणगे लक्ष्मि आली घरा योजनेमधून मुलीच्या जन्माचे स्वागत करण्यासाठी प्रसूत झालेल्या मातांना साडी व बालकांना बेबी कीट चे वाटप करण्यात आले
                  </p>
                </Card.Body>
              </Card>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
