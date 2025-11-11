import React from 'react';
import { FiUser, FiCalendar, FiMapPin, FiBook, FiGlobe, FiBriefcase, FiHeart, FiPhone, FiMail, FiAward } from 'react-icons/fi';
import Card from './ui/Card.jsx';
import SectionHeader from './ui/SectionHeader.jsx';
import Container from './ui/Container.jsx';

export default function About() {
  const personalData = [
    { icon: FiUser, label: 'नाव', value: 'चंद्रदीप शशिकांत नरके', color: 'text-blue-600', bg: 'bg-blue-100' },
    { icon: FiCalendar, label: 'जन्मतारीख', value: '२०.१०.१९६७', color: 'text-purple-600', bg: 'bg-purple-100' },
    { icon: FiMapPin, label: 'जन्मठिकाण', value: 'कोल्हापूर', color: 'text-green-600', bg: 'bg-green-100' },
    { icon: FiBook, label: 'शिक्षण', value: 'B.E. Civil', color: 'text-indigo-600', bg: 'bg-indigo-100' },
    { icon: FiGlobe, label: 'ज्ञात भाषा', value: 'मराठी, हिंदी, इंग्रजी', color: 'text-teal-600', bg: 'bg-teal-100' },
    { icon: FiBriefcase, label: 'व्यवसाय', value: 'शेती', color: 'text-amber-600', bg: 'bg-amber-100' },
    { icon: FiHeart, label: 'वैवाहिक स्थिती', value: 'विवाहित', color: 'text-pink-600', bg: 'bg-pink-100' },
    { icon: FiUser, label: 'पत्नीचे नाव', value: 'राजलक्ष्मी चंद्रदीप नरके', color: 'text-rose-600', bg: 'bg-rose-100' },
    { icon: FiPhone, label: 'फोन', value: '०२३१-२६२३९७३', color: 'text-cyan-600', bg: 'bg-cyan-100' },
    { icon: FiMail, label: 'ई-मेल', value: 'chandradeepnarake@rediffmail.com', color: 'text-orange-600', bg: 'bg-orange-100' },
    { icon: FiMapPin, label: 'पत्ता', value: 'कृषीचंद्र, ११८७-ए, शिवाजी पेठ, कोल्हापूर', color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { icon: FiAward, label: 'राजकीय पक्ष', value: 'शिवसेना', color: 'text-orange-600', bg: 'bg-orange-100' }
  ];

  const positions = [
    { type: 'अध्यक्ष', org: 'कुंभी कासारी सहकारी साखर कारखाना लि., कुडित्रे.' },
    { type: 'संस्थापक/मुख्य', org: 'कुंभी कासारी सहकारी बॅंक लि., कुडित्रे.' },
    { type: 'संस्थापक/मुख्य', org: 'कुंभी कासारी शिक्षण समूह. कुडित्रे.' },
    { type: 'उपाध्यक्ष', org: 'कोल्हापूर जिल्हा अ‍ॅमॅच्युअर स्विमिंग असोसियशन' },
    { type: 'उपाध्यक्ष', org: 'कोल्हापूर चेंबर ऑफ कॉमर्स' },
    { type: 'सदस्य', org: 'प्रमोटर्स अ‍ॅण्ड बिल्डर्स असोसियशन' }
  ];

  const socialWorkData = {
    main: [
      'सन १९८८-८९ पासून विद्यार्थीदशेत असताना महाविद्यालयीन विद्यार्थ्यांची फी वाढ, शहर बस पास भाडेवाढ, विद्यार्थ्यांच्या अडीअडचणी सोडवण्यासाठी एन.एस.यू.आय. च्या माध्यमातून सामाजिक कार्याचा प्रारंभ केला. युवक काँग्रेसच्या माध्यमातून गावोगाव विद्यार्थी संघटना स्थापन करून युवकांना संघटित केले. शिवाजी स्टुडंट्स कौन्सिलच्या माध्यमातून महाविद्यालयीन विद्यार्थ्यांना न्याय देण्याचे काम केले.',
      '१९९४-९५ मध्ये आपले आजोबा आणि कुंभी-कासारी साखर कारखान्याचे संस्थापक चेअरमन स्वर्गीय दि. सी. नरके यांच्या मार्गदर्शनाखाली कुंभी-कासारी साखर कारखान्यावर संचालक म्हणून निवडून आल्यानंतर परिसरातील शेतकऱ्यांपर्यंत पोहोचण्याची संधी मिळाली. १९९७-९८ व १९९८-९९ मध्ये चेअरमन पदी निवड झाली.',
      'कारखान्याचे चेअरमन म्हणून काम करताना ऊस उत्पादकांना अधिकाधिक दर देण्याचा प्रयत्न केला. त्याचबरोबर कुंभी-कासारी सहकारी बँकेच्या चेअरमन पदावर १९९८ ते २००५ पर्यंत काम करताना शेतकऱ्यांना शेतीसाठी कर्जपुरवठा, तरुणांना व व्यावसायिकांना उद्योगधंद्यासाठी कर्जपुरवठा तसेच उच्च शिक्षणासाठी कमी व्याजदराने कर्जपुरवठा केला आहे.'
    ],
    points: [

      'महाराष्ट्र राज्य स्पर्धा परीक्षार्थी उमेदवारांची वयोमर्यादा वाढविण्याचे यशस्वी आंदोलन.',
      'कै. डी. सी. नरके स्मृती व्याख्यानमालेद्वारे थोर विचारवंतांकडून समाजप्रबोधन.',
      'पूरग्रस्तांना मदत साहित्याचे वेळोवेळी वाटप.',
      'रक्तदान शिबिरे व आरोग्यविषयक शिबिरांचे आयोजन.',
      'राज्यस्तरीय नेमबाजी स्पर्धा व कुस्ती स्पर्धांचे आयोजन तसेच परिसरातील खेळाडूंना वार्षिक मानधन.',
      'शेतकऱ्यांना सरसकट कर्जमाफी मिळावी म्हणून आंदोलन.',
      'कुंभी-कासारी साखर कारखान्यात उत्कृष्ट व्यवस्थापन व उच्च दर देण्यात अग्रसर.',
      'ग्रामीण भागातील शेती पंपांसाठी विद्युत भारनियमन कमी करण्यासाठी यशस्वी आंदोलन.',
      'शेती वीजपंपाच्या विद्युत वापरावरील अन्याय्य दरवाढ कमी करण्यासाठी यशस्वी आंदोलन.',
      'शेतीमालाला हमीभाव मिळण्यासाठी विविध स्तरावर पाठपुरावा.'
    ],
    cooperative: [
      'कुंभी-कासारी बँकेच्या माध्यमातून शेती, उद्योग व युवकांना स्वयंरोजगारासाठी सुलभ अर्थसाहाय्य.',
      'करवीर मतदारसंघातील गावांमध्ये दूध सहकारी संस्था, सेवा संस्था, पाणीपुरवठा संस्था यांच्या माध्यमातून घरोघरी व्यक्तिगत संपर्क.'
    ],
    education: [
      'कुंभी-कासारी शिक्षण समूहांतर्गत शाळा व २ कॉलेजची उभारणी.',
      'परिसरातील आंतरराष्ट्रीय दर्जाचे पैलवान घडविण्यासाठी अत्याधुनिक व्यायामशाळा, तज्ञांकडून प्रशिक्षण व निवासव्यवस्था असणाऱ्या कुस्ती संकुलाची उभारणी.'
    ]
  };

  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-orange-50/30 to-slate-50 scroll-mt-16">
      <Container size="lg">
        <SectionHeader 
          title="परिचय"
          subtitle="वैयक्तिक माहिती आणि सामाजिक कार्याचा इतिहास"
        />

        {/* Personal Data Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-12">
          {personalData.map((item, i) => (
            <Card key={i} variant="elevated" hoverable className="group">
              <Card.Body padding="md">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-lg ${item.bg} ${item.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-slate-600 mb-1">{item.label}</h4>
                    <p className="text-base font-medium text-slate-900 break-words">{item.value}</p>
                  </div>
                </div>
              </Card.Body>
            </Card>
          ))}
        </div>

        {/* Positions Section */}
        <div className="mb-12">
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6 text-center">
            पदाधिकारी आणि जबाबदार्या
          </h3>
          <div className="grid md:grid-cols-2 gap-4 md:gap-6">
            {positions.map((pos, i) => (
              <Card key={i} variant="elevated" hoverable className="border-l-4 border-orange-600">
                <Card.Body padding="md">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0">
                      <FiAward className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="inline-block px-3 py-1 bg-orange-100 text-orange-700 text-xs font-semibold rounded-full mb-2">
                        {pos.type}
                      </span>
                      <p className="text-base font-medium text-slate-900 leading-relaxed">{pos.org}</p>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            ))}
          </div>
        </div>

        {/* Social and Political Work Section */}
        <Card variant="elevated" className="border-t-4 border-orange-600">
          <Card.Header gradient>
            <h3 className="text-xl sm:text-2xl font-bold text-center">
              सामाजिक व राजकीय कार्य
            </h3>
          </Card.Header>
          
          <Card.Body padding="lg">
            {/* Main paragraphs */}
            <div className="space-y-4 mb-8">
              {socialWorkData.main.map((para, i) => (
                <p key={i} className="text-slate-700 text-base leading-relaxed flex items-start gap-3 p-4 bg-orange-50/50 rounded-lg">
                  <span className="text-orange-600 font-bold text-xl mt-1">▸</span>
                  <span>{para}</span>
                </p>
              ))}
            </div>

            {/* Bullet points */}
            <div className="mb-8">
              <h4 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-orange-600 rounded"></span>
                प्रमुख कार्य
              </h4>
              <div className="grid sm:grid-cols-2 gap-3">
                {socialWorkData.points.map((point, i) => (
                  <div key={i} className="text-slate-700 text-base leading-relaxed flex items-start gap-2 p-3 hover:bg-orange-50/50 rounded-lg transition-colors">
                    <span className="text-orange-600 font-bold mt-1">✓</span>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Cooperative Section */}
            <div className="mb-8">
              <h4 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-orange-600 rounded"></span>
                सहकारी संस्था
              </h4>
              <div className="space-y-3">
                {socialWorkData.cooperative.map((item, i) => (
                  <div key={i} className="text-slate-700 text-base leading-relaxed flex items-start gap-2 p-3 bg-blue-50/50 rounded-lg">
                    <span className="text-blue-600 font-bold mt-1">▸</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Section */}
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-orange-600 rounded"></span>
                शिक्षण व क्रिडा क्षेत्र
              </h4>
              <div className="space-y-3">
                {socialWorkData.education.map((item, i) => (
                  <div key={i} className="text-slate-700 text-base leading-relaxed flex items-start gap-2 p-3 bg-green-50/50 rounded-lg">
                    <span className="text-green-600 font-bold mt-1">▸</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card.Body>
        </Card>
      </Container>
    </section>
  );
}
