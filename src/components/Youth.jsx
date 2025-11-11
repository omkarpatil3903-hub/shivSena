import React from 'react';
import { FiActivity, FiTarget, FiAward, FiUsers, FiTrendingUp } from 'react-icons/fi';
import { motion } from 'framer-motion';
import Card from './ui/Card.jsx';
import SectionHeader from './ui/SectionHeader.jsx';
import Container from './ui/Container.jsx';
import cricketImg from '../assets/images/cricket.jpg';
import YuvakNext2Img from '../assets/images/yuvak-next2.jpg';
import Img from '../assets/images/1.jpg';
import Img1 from '../assets/images/2.jpg';
import FootballSpardhaImg from '../assets/images/D.C. Narake Football Spardha1.jfif';
import MarathonSpardhaImg from '../assets/images/D.C. Narake Marathon Spardha.jpg';
import KustiImg from '../assets/images/kusti.jfif';
import YuvakGroupImg from '../assets/images/yuvakgroup.jfif';
import nembajiImg from '../assets/images/nembaji.jpg';
import KridabhumipujanImg from '../assets/images/kridabhumipujan.jpg';

export default function Youth() {
  const stats = [
    { icon: FiActivity, label: 'खेळ प्रकार', count: '8+', color: 'bg-green-100 text-green-700' },
    { icon: FiUsers, label: 'खेळाडू', count: '1000+', color: 'bg-blue-100 text-blue-700' },
    { icon: FiAward, label: 'स्पर्धा', count: '50+', color: 'bg-purple-100 text-purple-700' },
    { icon: FiTrendingUp, label: 'वर्षांचा अनुभव', count: '21+', color: 'bg-orange-100 text-orange-700' },
  ];

  return (
    <section id="youth" className="py-8 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-br from-orange-50/30 to-slate-50 scroll-mt-16" aria-labelledby="youth-heading">
      <Container>
        <SectionHeader
          id="youth-heading"
          title="युवक व क्रिडा"
          subtitle="खेळांच्या माध्यमातून सध्याची पिढी सशक्त करण्यासाठी कुस्ती, फुटबॉल तसेच पारंपारीक लाठी-काठी अशा खेळांना प्रोत्साहन"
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
                    alt="आमदार चषक २०१९ क्रिकेट स्पर्धा"
                    loading="lazy"
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <Card.Body padding="md" className="bg-gradient-to-br from-orange-50 to-white">
                  <p className="text-slate-700 text-sm leading-relaxed text-center">
                    आमदार चषक २०१९ क्रिकेट स्पर्धा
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
                    alt="स. डी.सी.नरके फुटबॉल चषक स्पर्धा व आयोजन"
                    loading="lazy"
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <Card.Body padding="md" className="bg-gradient-to-br from-orange-50 to-white">
                  <p className="text-slate-700 text-sm leading-relaxed text-center">
                    स. डी.सी.नरके फुटबॉल चषक स्पर्धा व आयोजन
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
                    alt="विविध स्तरावर कुस्ती स्पर्धांचे आयोजन"
                    loading="lazy"
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <Card.Body padding="md" className="bg-gradient-to-br from-orange-50 to-white">
                  <p className="text-slate-700 text-sm leading-relaxed text-center">
                    विविध स्तरावर कुस्ती स्पर्धांचे आयोजन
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
                    alt="मॅराथॉन स्पर्धांचे आयोजन व सहभाग"
                    loading="lazy"
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <Card.Body padding="md" className="bg-gradient-to-br from-orange-50 to-white">
                  <p className="text-slate-700 text-sm leading-relaxed text-center">
                    मॅराथॉन स्पर्धांचे आयोजन व सहभाग
                  </p>
                </Card.Body>
              </Card>
            </motion.div>
          </div>
        </div>

        {/* Key Achievements */}
        <Card variant="elevated" className="border-t-4 border-orange-600 mb-8">
          <Card.Header gradient>
            <h3 className="text-xl sm:text-2xl font-bold text-center">क्रिडा व युवक कल्याण</h3>
          </Card.Header>
          <Card.Body padding="lg">
            <div className="space-y-4">
              {[
                "हिंदकेसरी श्रीमती खंडेकरांचे व हिंदकेसरी दिनानाथ सिंह यांना आंतरराष्ट्रीयपासुनची मुख्यमंत्री सहाय्यता निधीमधून 'प्याज चाचं' व्दारा सन्मानीत केले.",
                "हिंदकेसरी व महाराष्ट्र केसरी मल्लांच्या मानधनामध्ये वाढ करणे घेतली.",
                "आंतरराष्ट्रीय खेळाडू श्री. विजय शिंदे, हणमंतनगडी, तां. करवीर यांना शासकीय सेवेत रुजू केले.",
                "पै. यूयराज पाटील कुस्ती संकुल- कुंभी-कासारी कारखाण्याच्याआवत कुस्ती संकुलाची उभारणी करून त्यामध्ये अनुभवी व्यायामशाळा व निवासी व्यवस्थेची सोय.",
                "के. शंशिकांत नरके शूटींग रेंज ची स्थापना - सध्या या रेंजेचे चार खेळाडू स्पोर्ट्स ऑथॉरिटी ऑफ इंडिया (साई) कडे प्रशिक्षण घेत आहेत.",
                "के. डी.सी. नरके अर्धमॅरेथॉन स्पर्धा - गेली २१ वर्षे नवोदित खेळाडूंसाठी जिल्हास्तरीय स्पर्धेचे आयोजन.",
                "ग्रामीण भागातील मुलांमध्ये फुटबॉल खेळविषयी आवड निर्माण होण्यासाठी दरवर्षी कृषिडेचे के. डी.सी.नरके फुटबॉल चषक स्पर्धेचे आयोजन.",
                "मतदारसंघातील तालीम व व्यायामशाळेची उभारणी व व्यायाम साहित्य वाटप."
              ].map((point, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
                >
                  <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                  <span className="text-slate-700 text-base leading-relaxed">{point}</span>
                </motion.div>
              ))}
            </div>
          </Card.Body>
        </Card>

        {/* Sports Timeline Gallery */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">खेळ टाइमलाइन</h3>
          <div className="space-y-8">
            {[
              { img: FootballSpardhaImg, text: "स्व. दि.सी. नरके स्मुर्तीदिन निमित्य आयोजित फुटबॉल स्पर्धा", arrow: "right" },
              { img: MarathonSpardhaImg, text: "स्व.दि.सी.नरके स्मुर्तीदिन आयोजित म्याराथोनस्पर्धा", arrow: "left" },
              { img: KustiImg, text: "कुस्तीला चालना देण्यासाठी कुस्ती स्पर्धा", arrow: "right" },
              { img: YuvakGroupImg, text: "उदयोनमुख मल्लांना आंतरराष्ट्रीय दर्जाचे प्रशिक्षण देण्यासाठी कुस्ती संकुलाची उभारणी", arrow: "left" },
              { img: nembajiImg, text: "नेमबाजांना प्रोत्साहन मिळनेसाठी नेमबाजी स्पर्धेचे आयोजन तसेच शूटिंग रेंज ची उभारणी", arrow: "right" },
              { img: KridabhumipujanImg, text: "कुस्ती संकुल भूमी पूजन", arrow: "left" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: item.arrow === "left" ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex flex-col md:flex-row items-center gap-6 ${
                  item.arrow === "left" ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="w-full md:w-1/2">
                  <Card variant="elevated" hoverable>
                    <img
                      src={item.img}
                      alt={item.text}
                      loading="lazy"
                      className="w-full h-80 object-cover rounded-xl"
                    />
                  </Card>
                </div>
                <div className={`w-full md:w-1/2 ${item.arrow === "left" ? "md:text-left" : "md:text-right"}`}>
                  <Card variant="elevated" className="border-l-4 border-orange-600">
                    <Card.Body padding="lg">
                      <p className="text-slate-800 font-medium text-lg leading-relaxed">{item.text}</p>
                    </Card.Body>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
