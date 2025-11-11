import React from 'react';
import { motion } from 'framer-motion';
import Card from './ui/Card.jsx';
import SectionHeader from './ui/SectionHeader.jsx';
import Container from './ui/Container.jsx';
import Andolan1Img from '../assets/images/andolan1.jpg';
import Andolan2Img from '../assets/images/andolan2.jpg';
import AndolaneImg from '../assets/images/andolane.jpg';
import Andolan5Img from '../assets/images/andolan5.jpg';
import MSEBAndolaneImg from '../assets/images/MSEBAndolane.jpg';
import TollVirodiMorchyaImg from '../assets/images/TollVirodiMorchya.jfif';
import BalingaHaddavadVirodhiAndolaneImg from '../assets/images/BalingaHaddavadVirodhiAndolan.jfif';
import ShiroliTollNakaJalalaImg from '../assets/images/ShiroliTollNakaJalala.jfif';

export default function Testimonials() {

  const featuredMovements = [
    { img: Andolan1Img, caption: "मराठा आरक्षण मोर्च्यामध्ये सक्रीय सहभाग", category: 'सामाजिक' },
    { img: Andolan2Img, caption: "गोकुळ मल्टीस्टेट च्या विरोधात", category: 'राजकीय' },
    { img: AndolaneImg, caption: "कोल्हापूर खंडपीठ समर्थनात सहभाग", category: 'राजकीय' },
    { img: Andolan5Img, caption: "कोल्हापूर महानगरपालिका हद्दवाढ विरोधात", category: 'सामाजिक' }
  ];

  const timelineEvents = [
    { img: ShiroliTollNakaJalalaImg, text: "शिरोली नाका टोल आंदोलन", date: "12-1-2014", location: "शिरोली" },
    { img: TollVirodiMorchyaImg, text: "टोल विरोधी मोर्चा", date: "18-02-2014", location: "कोल्हापूर" },
    { img: BalingaHaddavadVirodhiAndolaneImg, text: "बालिंगा हद्दवाढ विरोधी आंदोलन", date: "2014", location: "बालिंगा" },
    { img: MSEBAndolaneImg, text: "गुर्हाळ घरांना अखंडित वीजपुरवठा करणेबाबत व वीज बिलापोटी शेती पंपाचे वीज न तोडनेचे निवेदन", date: "2014", location: "गुर्हाळ" },
  ];

  return (
    <section id="movements" className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-slate-50 to-orange-50/30 scroll-mt-16">
      <Container>
        <SectionHeader 
          title="आंदोलने"
          subtitle="जनतेच्या हक्कांसाठी केलेली लढा"
        />


        {/* Key Movements List */}
        <Card variant="elevated" className="mb-12">
          <Card.Header gradient>
            <h3 className="text-xl font-bold text-center">प्रमुख आंदोलने</h3>
          </Card.Header>
          <Card.Body padding="lg">
            <ul className="space-y-3">
            {[
              "समाजाला त्यामागातील रंगीत लोकसंख्या विरुध्द कार्यरताचांचे शैक्षणिक कामी कल्याणसाठी केलेल्या आंदोलन.",
              "रंगीत लोक हिंदु धर्मामध्ये असल्याचे सिध्द करण्यासाठी जाहिराती तसेच चळवळी कामी कल्याणसाठी केलेल्या आंदोलन.",
              "रंगीत समाजात १८ साल वाचे मुलींचे विवाहाविषयी व रंगीत वारण्याचे तोंडीचे कच्वाळत सरक कल्याणसाठी केलेल्या आंदोलन.",
              "कार्य क्षेत्राला हर्पमानचा निर्माणस्तर पाहीजेपर्यंत पाहुघार.",
              "कोल्हापूर येथे आंदोलन हाऊसच्या विषयानुसार विविध निर्णयक्री कोल्हापुरी आंदोलन केलेल्या.",
              "कार्य क्षेत्रासाठी विमांना नवीन विमान जाऊंनामध्ये करमणुकेसाठी विवारणी.",
              "शेतकर्‍याचा गुळाचा योग्य दमुतत्व आंदोलन केली व गुळवन बशेक कर्ज सुविधा सुरू कमी करण्यासाठी आंदोलन दिल्यामागुन.",
              "इच्छितम पहारण्यानुच्या रंगीत मायाना वारण्याचे तोंडीगत कवीमध्ये काही आंदोलन केलेल्या.",
              "त्याचबरोबर खांब व करण्यासाठी विमांनामागुन अशांति होण्यासाठी आंदोलन सर्मागुन.",
              "इच्छित-कौटुंबिक खांब व करण्यासाठी आंदोलन सर्मागुन विमांनामागुन कागा.",
              "रोकोआकार गिरन दिया नाकाराचा विषा कल्पाच्या कस्वामळ्यसाठी मुंबई सदे घटने कोहारो सद्यंचे वर्णोन पुस्तकार."
            ].map((text, i) => (
              <motion.li 
                key={i} 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5">✓</span>
                <p className="text-slate-700 text-base leading-relaxed">{text}</p>
              </motion.li>
            ))}
            </ul>
          </Card.Body>
        </Card>

        {/* Featured Movements Grid */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">फोटो गॅलरी</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredMovements.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card variant="elevated" hoverable className="group h-full">
                <div className="absolute top-4 right-4 z-10">
                  <span className="inline-block px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-bold shadow-md">
                    {item.category}
                  </span>
                </div>
                <div className="relative overflow-hidden">
                  <img 
                    src={item.img} 
                    alt={item.caption}
                    loading="lazy"
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <Card.Body padding="md" className="bg-gradient-to-br from-orange-50 to-white">
                  <p className="text-slate-700 text-sm font-medium text-center leading-relaxed">{item.caption}</p>
                </Card.Body>
              </Card>
            </motion.div>
          ))}
          </div>
        </div>

        {/* Timeline Section */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">आंदोलनांची टाइमलाइन</h3>
          <div className="space-y-8">
          {timelineEvents.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-6`}
            >
              <div className="w-full md:w-1/2">
                <Card variant="elevated" hoverable>
                  <img 
                    src={event.img} 
                    alt={event.text}
                    loading="lazy"
                    className="w-full h-80 object-cover rounded-t-xl"
                  />
                </Card>
              </div>
              <div className={`w-full md:w-1/2 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                <Card variant="elevated" className="border-l-4 border-orange-600">
                  <Card.Body padding="lg">
                    <p className="text-slate-800 font-semibold text-lg leading-relaxed">{event.text}</p>
                  </Card.Body>
                </Card>
              </div>
            </motion.div>
          ))}
          </div>
        </div>

        {/* Legacy Grid - Removed, replaced with timeline */}
        <div className="hidden">
          <div className="grid sm:grid-cols-2 gap-5 mb-12">
          {[
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
              <img 
                src={item.img} 
                alt={item.caption} 
                className="w-full h-80 object-cover"
              />
              <div className="p-3 text-center bg-orange-50">
                <p className="text-slate-700 text-sm font-medium">{item.caption}</p>
              </div>
            </div>
          ))}
          </div>
        </div>

      </Container>
    </section>
  );
}
