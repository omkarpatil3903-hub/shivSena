import React from 'react';
import { motion } from 'framer-motion';
import Card from './ui/Card.jsx';
import SectionHeader from './ui/SectionHeader.jsx';
import Container from './ui/Container.jsx';
import socialImg from '../assets/images/social.jpg';
import socialImg2 from '../assets/images/social2.jpg';

const socialWork = [
  
];

export default function Social() {

  return (
    <section id="social" className="py-8 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-br from-orange-50/30 to-slate-50 scroll-mt-16" aria-labelledby="social-heading">
      <Container>
        <SectionHeader
          id="social-heading"
          title="सामाजिक व धोरणात्मक कार्य"
          subtitle="जनतेसाठी संकटामध्ये मदतीसाठी धावून जावून सामाजिक बांधिलकी जोपासली"
        />
        

        {/* Images Gallery */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">फोटो गॅलरी</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { img: socialImg, caption: "सामाजिक कार्यक्रम" },
              { img: socialImg2, caption: "जनसंपर्क कार्यक्रम" }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card variant="elevated" hoverable className="group h-full">
                  <div className="relative overflow-hidden">
                    <img 
                      src={item.img} 
                      alt={item.caption}
                      loading="lazy"
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <Card.Body padding="sm" className="bg-gradient-to-br from-orange-50 to-white">
                    <p className="text-slate-700 text-sm font-medium text-center">{item.caption}</p>
                  </Card.Body>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements List */}
        <Card variant="elevated" className="border-t-4 border-orange-600">
          <Card.Header gradient>
            <h3 className="text-xl sm:text-2xl font-bold text-center">प्रमुख कामगिरी</h3>
          </Card.Header>
          <Card.Body padding="lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">कळे-खेरीवडे येथे दिवाणी न्यायाधीश कनिष्ठस्तर व प्रथम वर्ग न्यायदंडाधिकारी, न्यायालयाची स्थापना व न्यायलय सुरु.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">कळे येथे पोलिस स्टेशनची स्थापना.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">कोल्हापूर वैभववाडी रेल्वे मार्गासाठी यशस्वी पाठपुरावा.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">टोल विरोधी आंदोलन विधानसभा निवडणूकीमध्ये दिलेल्या आश्वासनानुसार कोल्हापूर शहरासह ग्रामीण जनतेवर लादलेला टोल हटविण्यात यशस्वी ठरलो.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">कोल्हापूर शहर हद्दवाढ विरोधी यशस्वी जन आंदोलन.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">शेतकऱ्यांना कर्जमाफी देणेसाठी विधानसभेत जोरदार मागणी व यशस्वी.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">मराठा क्रांती मोर्चामध्ये सक्रीय पुढाकार.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">कोल्हापूर जिल्हा दूध उत्पादक संघ (गोकूळ) चे मल्टीस्टेट विरोधी आंदोलन.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">येतयडे, ता. पन्हाळा व पाटपन्हाळा ता. पन्हाळा येथे एम.एस.ई.बी. सबस्टेशनची निमिर्ती केली.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">राष्ट्रीय पेयजल योजनेस असणाऱ्या १० टक्के लोकवर्गणीची अट विधानसभेत रद्द करुन घेतली.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">संजय गांधी निराधार योजनेतील लाभार्थ्यांना दरमहा रुपये १२००/- व श्रवणबाळ वृध्दापकाळ च इंदीरा गांधी वृध्दापकाळ योजनेतील लाभार्थ्यांना दरमहा रुपये १०००/- इतकी पेन्शन लागू होणेबाबत विधानसभेत वेळोवेळी मागणी व सातत्याने केलेल्या पाठपुराव्यामुळे मागणीला यश आले.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">महाराष्ट्रातील काही भागात शेतकऱ्यांना कृषि पंपासाठी जादा हॉर्स पॉवर्सच्या दराने वीज आकारणी केल्यामुळे शेतकऱ्यांना ही बिले मान्य नसल्यामुळे बिले भरली गेली नाहीत. महावितरणेदेखील यामध्ये दुरुस्ती न केल्यामुळे वीज बिलाची थकबाकी वाढून जवळपास १८ हजार कोटी झाली होती. चीज गळती आणि वीज चोरीचे प्रमाण लपविण्यासाठी जादा हॉर्स पॉवर्सची बील काढून कृषि पंपाची थकबाकी वाढवण्यासाठी हा प्रकार महावितरणने केला आहे याची चौकशीचा अहवाल जाहिर करा अशी मागणी विधानसभा अधिवेशनामध्ये केली.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">कोल्हापूर शहराबाहेरील प्रस्तावीत रिंगरोडचे कामाला सुरुवात</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">सहकारी मालकीच्या धरण संस्थांची शासकीय पाणीपट्टी कमी करुन घेतली.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">सहकारी मालकीच्या धरण संस्थांच्या देखभाल दुरुस्ती खर्च मिळवून दिला.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">मतदारसंघातील कोल्हापूर पध्दतीचे बंधारे दुरुस्तीसाठी निधी उपलब्ध करुन दिला.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">महाराष्ट्र राज्य उच्छ्युक्त शिवार योजनेअंतर्गत नाला, बंधारे, माती बंधारे, मजगीसाठी कोटयावधी निधी उपलब्ध करुन दिला,</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">लघु पाटबंधारे योजने अंतर्गत वाशी व पणारे, ता. पन्हाळा येथे तलावाच्या कामास सुरुवात.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">साखर कारखान्यांचा विविध अडचणींचाबत विधानसभेत प्रश्न मांडले.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">साखरेला रुपये ३१/- इतका हमीभाव देण्यासाठी केंद्र सरकारकडे पाठपुरावा केला.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">कुंभी-कासारी सह. साखर कारखान्याय सन २०१७-१८ साठी नेशनल फेडरेशन ऑफ कॉ-ऑप कुंभी-कासारी सह. साखर कारखान्यास सन २०१७-१८ साठी नॅशनल फेडरेशन ऑफ कॉ-ऑप शुगर फॅक्टरीज लि. न्यू दिल्ली मार्फत "सर्वाधिक उच्च साखर उतारा" पुरस्कार मिळाला.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">कुंभी-कासारी सह. साखर कारखान्यास सन २०१७-१८ साठी वसंतदादा शुगर इन्स्टिट्यूट मार्फत "उत्कृष्ठ तांत्रिक कार्यक्षमता" हा व्दितीय क्रमांक पुरस्कार मिळाला.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">महालक्ष्मी तिर्थक्षेत्र आराखड्याबाबत विधानसभेत वेळोवेळी पाठपुरावा केला.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">कोल्हापूर येथे पोलिस मुख्यालय (कमिशनर रेंज) होणेबाबत विधानसभेत वेळोवेळी मागणी.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">निगवे दुमाला क्रिडा संकूलाचे काम पूर्ण झाले असून बाचणी क्रिडासंकूलासाठी रुपये ९० लाख इतका निधी मंजूर करुन घेतला.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">कोल्हापूर येथील बंद असलेल्या राजर्षि शाहू मिलची जागा काही लोकांचा गारमेंट पार्कच्या माध्यमातून खाजगी चिकसकाला देण्याचा घाट होता. परंतु शाहू मिल ही लोकराजा राजर्षि शाहू महारांजानी सुरु केलेली राज्यातील पहिली मिल होती. या ठिकाणी राजर्षि शाहू महाराजांच्या महान कार्याचा आदर्श डोळयासमोर ठेऊन या ठिकाणी राजर्षी शाहू महाराजांचे भव्य स्मारक उभारण्यात याचे. यामध्ये शाहू महाराजांच्या जीवनाशी व कार्याशी निगडीत असणाऱ्या वस्तूंचे संग्रहालय, वाचनालय, उद्यान उभारण्याबातची आग्रही मागणी विधानसभेत केली.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">मुंबई-बेंगलोर कॉरीडॉरसाठी विधानसभेत मागणी व पाठपुरावा.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">आरोग्य, पुरस्थिती, अपघात आदी आपत्कालिन स्थितीतील व्यवस्थेसाठी सक्षम यंत्रणा सतत कार्यरत.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">गगनबावडा गावठाण पैकी धनगरवाडा येथील धनगर समाजास वन विभागाची जमीन मालकी हक्काने मिळवून दिली.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">कोल्हापूर जिल्हा प्रादेशीक आराखडा कोल्हापूर जिल्हयाचा बहुचर्चीत प्रादेशिक आराखडा मंजूर झाल्याची घोषणा झाली. परंतू त्यामध्ये नागरिकांच्या सुमारे साडेसहा हजार तक्रारी प्रलंबीत असल्याचे मा. मुख्यमंत्री यांच्या निदर्शनास आणून दिले. त्यानंतर सदरच्या तक्रारीचे निवारण करणेसाठी समिती गठीत करण्यासाठी यशस्वी प्रयत्न करुन या सर्व तक्रारींचे संपूर्ण निराकरण केलेनंतरच कोल्हापूर जिल्हा प्रादेशिक आराखड्याची अमंलबजावणी करणेची मुख्यमंत्र्यांची घोषणा.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">सीमाभाग प्रश्नी विधानसभेत आवाज उठवला.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">कोल्हापूर जिल्हयात सोयाबीन हमीभाव केंद्र व भात खरेदी केंद्र तात्काळ सुरु करणेबाचत विधानसभेत मागणी</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">खंडकरी शेतकऱ्यांना त्यांच्या मुळ जमीनी यशस्वीरित्या परत मिळवून दिल्या.</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">✓</span>
                <span className="text-slate-700 text-base leading-relaxed">दुर्ग संपर्चन योजनेमध्ये गगनगडाचा समावेश करणेबायत पाठपुरावा केला.</span>
              </motion.div>
            </div>
          </Card.Body>
        </Card>
      </Container>
    </section>
  );
}
