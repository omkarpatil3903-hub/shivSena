import React from "react";
import { motion } from 'framer-motion';
import Card from './ui/Card.jsx';
import SectionHeader from './ui/SectionHeader.jsx';
import Container from './ui/Container.jsx';
import SakharKarkhanaImg from '../assets/images/Sakhar Karkhana.jfif';
import SahkarKarkhana2Img from '../assets/images/sahkar-karkhana2.jfif';
import SahkarKarkhana3Img from '../assets/images/sahkar-karkhana3.jfif';
import SahkarKarkhana4Img from '../assets/images/sahkar-karkhana4.jpg';
import SahkarKarkhana5Img from '../assets/images/sahkar-karkhana5.jpg';
import SahkarKarkhana6Img from '../assets/images/sahkar-karkhana6.jpg';
import SahakarImg from '../assets/images/sahakar.jpg';

const CooperationWork = () => {
  const workData = [
    {
      text: "कुंभी कासारी सहकरी साखर कारखाना, कुडित्रे.",
      img: SakharKarkhanaImg,
      arrow: "right",
    },
    {
      text: "कारखान्यातून मिळणाऱ्या ब गॅसपासून वीज निर्मिती",
      img: SahkarKarkhana2Img,
      arrow: "left",
    },
    {
      text: "कारखाना परिसरातील गरज लक्षात घेवून कारखाना परिसरामध्ये पेट्रोल पंप उभारण्यात आला",
      img: SahkarKarkhana3Img,
      arrow: "right",
    },
    {
      text: "जपणूक आरोग्याची साखर कारखाण्याच्या माध्यमातून कारखाना परिसरातील नागरिकांची मोफत नेत्र तपासणी व नेत्र शस्त्र क्रिया शिबिर प्रसंगी",
      img: SahkarKarkhana4Img,
      arrow: "left",
    },
    {
      text: "कार्य क्षेत्रातील उस शेतीवर पडलेल्या रोगाची प्रत्यक्ष शेती प्लाटवर जावून माहिती घेतली आणि तातडीने उपाय योजना",
      img: SahkarKarkhana5Img,
      arrow: "right",
    },
    {
      text: "तत्कालीन पाटबंधारे मंत्री अजितराव घोरपडेसो यांचे समवेत कोल्हापूर पद्धतीचे बंधा-याना निधी मिळवुन देण्यासाठी प्रत्यक्ष साइटवर माहिती देतानां.",
      img: SahkarKarkhana6Img,
      arrow: "left",
    },
  ];

  return (
    <section id="cooperation" className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-orange-50/30 to-slate-50 scroll-mt-16">
      <Container>
        <SectionHeader
          title="सहकार"
          subtitle="सहकारी साखर कारखाना व बॅंक या सहकारी संस्थेच्या माध्यमातून विकास साधला"
        />

        {/* Timeline Gallery */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">कार्याची टाइमलाइन</h3>
          <div className="space-y-8">
            {workData.map((item, index) => (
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
                      className="w-full h-80 object-cover rounded-t-xl"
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

        {/* Key Achievements */}
        <Card variant="elevated" className="border-t-4 border-orange-600">
          <Card.Header gradient>
            <h3 className="text-xl sm:text-2xl font-bold text-center">सहकारी क्षेत्रातील प्रमुख कार्ये</h3>
          </Card.Header>
          <Card.Body padding="lg">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">सहकारी साखर कारखाना व बॅंक या सहकारी संस्थेच्या माध्यमातून विकास साधला.</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">ग्रामीण भागातील विविध भागातील लोकांच्या राहणीमानाचा दर्जा सुधारावा यासाठी विविध संस्थां म्हणजे सहकारी संस्था, ग्राहक भांडार, बॅंक, दुध संस्था, पतसंस्था इत्यादी स्थापन केल्या व रोजगार उपलब्ध करून देणेसाठी प्रयत्न.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">कुंभी कासारी सहकारी साखर कारखानांतर्गत पॉवर जनरेशन प्लॅट सुरू केला.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">कोल्हापूर जिल्हयातील पश्चिम भागात मोठया गुंतवणुकीचा पाणीपुरवठा संस्थांची स्थापना त्यामुळे शेतकऱ्यांना त्यांच्या शेतीसाठी लाभ देणेसाठी प्रयत्न.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">शेतकऱ्यांना शेतीविषयक मार्गदर्शन करणेसाठी तज्ञ व्यक्तिंची मार्गदर्शनपर भाषणे, चर्चासत्रे आयोजित करून शेतकऱ्यांना शेती सुधार योजना कार्यान्वित केल्या.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">शेतकऱ्यांना शेती बरोबरच दुय्यम धंदा म्हणजे दुग्ध व्यवसाय वृध्दीसाठी जवळजवळ २०० दुध डेअऱ्यांना अर्थसहाय्य उपलब्ध करून दिले.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">सहकारी क्षेत्राच्या माध्यमातून जवळजवळ १००० तरूणांना उदरनिर्वाहाचे साधन नोकरीच्या माध्यमातून उपलब्ध करून दिले.</span>
              </motion.div>
            </div>
          </Card.Body>
        </Card>
      </Container>
    </section>
  );
};

export default CooperationWork;
