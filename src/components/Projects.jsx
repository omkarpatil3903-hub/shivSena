import React from 'react';
import { FiArrowLeft } from 'react-icons/fi';
import { motion } from 'framer-motion';
import Card from './ui/Card.jsx';
import Button from './ui/Button.jsx';
import SectionHeader from './ui/SectionHeader.jsx';
import Container from './ui/Container.jsx';

// Parse development works with metadata
const parseDevelopmentWork = (text) => {
  const dateMatch = text.match(/^([०-९\d]+\s+[ऑ-ह\w]+\s+[०-९\d]+)/);
  const budgetMatch = text.match(/([०-९\d]+\s*(?:कोटी|लाख)\s*रुपये)/g);
  const locationMatch = text.match(/([ऀ-ॿ\w]+(?:\s+ता\.\s+[ऀ-ॿ\w]+)?\s+येथ)/g);
  
  return {
    date: dateMatch ? dateMatch[1] : null,
    budget: budgetMatch ? budgetMatch[0] : null,
    locations: locationMatch ? locationMatch.slice(0, 2) : [],
    text: text
  };
};

const developmentWorksRaw = [
  '०३ ऑक्टोबर २०२४ कुडित्रे ता. करवीर येथील, दलित वस्तीमध्ये समाज मंदिर बांधकाम, करण्यासाठीच्या 20 लाखांच्या मंजूर कामांचा आज माझ्या प्रमुख उपस्थितीत शुभारंभ करण्यात आला. भामटे तालुका करवीर येथील, ज्योतिर्लिंग देवालय परिसर सुशोभीकरण करणे, सभा मंडप बांधणे व इतर सोयी सुविधांसाठी दहा लाख रुपये. मागासवर्गीय वसाहतीमध्ये समाज मंदिर बांधकाम करण्यासाठी वीस लाख रुपये तर जय हनुमान तालीम बांधकाम करणे, कंपाउंड हॉल बांधणे, तसेच इतर सोयी सुविधा करणे याच्यासाठी वीस लाख रुपये अशा मंजूर कामांचा शुभारंभ करण्यात आला.',
  '०३ ऑक्टोबर २०२४ कोल्हापूर शहर वळण मार्ग राज्य मार्ग क्रमांक 194 रस्ता रुंदीकरण मजबुतीकरण व काँक्रीटीकरण करणेसाठी 5 कोटी, खूपिरे येथील, नवीन हरिजन वसाहत नाईक वसाहत नदी पाणवठ्याकडे जाणारा रस्ता सुधारणा करणेसाठी 35 लाख, हरिजन वसाहतीमध्ये समाज मंदिराचे उर्वरित काम व सुशोभीकरण करण्यासाठी 15 लाख, या कामांचा शुभारंभ करण्यात आला. याचबरोबर शिंदेवाडी तालुका करवीर येथे, व्यायाम शाळा इमारत बांधकामासाठी 15 लाखांच्या विकासकामांचा शुभारंभ करण्यात आला. वाकरे ता. करवीर येथील, मागासवर्गीय वस्तीमध्ये खुले सभागृह बांधणे व अंतर्गत रस्ते खडीकरण, डांबरीकरण, काँक्रिटीकरण करणे आणि आरसीसी गटर्स बांधकाम करणे याच्यासाठी 20 लाख रुपये, अंतर्गत रस्ते खडीकरण डांबरीकरण व काँक्रिटीकरण, आरसीसी गटर्स बांधण्यासाठी 20 लाख आणि 15 लाखाच्या मंजूर कामांचा शुभारंभ करण्यात आला.',
  '०३ ऑक्टोबर २०२४ शिंगणापूर तालुका करवीर येथील, शंकर रेसिडेन्सी येथील सर्जेराव निकम घर ते मुख्य रस्ता ओंकार आवळे घरापर्यंत रस्ता खडीकरण, डांबरीकरण व काँक्रीटीकरण करणे आणि गटर्स बांधकाम करणेसाठी भारतरत्न डॉक्टर बाबासाहेब आंबेडकर सामाजिक विकास योजनेतून दहा लाख रुपये, याचबरोबर रूपा गायकवाड यांची गल्ली रस्ता खडीकरण डांबरीकरण व कॉंक्रिटीकरण करणे याच्यासाठी दहा लाख तर ताई कांबळे गल्ली रस्ता खडीकरण डांबरीकरण व काँक्रीटीकरण आणि गटर्स बांधणे याच्यासाठी दहा लाख रुपयांच्या विकास कामांचे उद्घाटन करण्यात आले. हनुमंतवाडी, तालुका करवीर याठिकाणी देखील भूमिपूजन व उद्घाटन सोहळा पार पडला. पाडळी खुर्द तालुका करवीर येथील, माळवाडी गल्ली मधील अंतर्गत रस्ते खडीकरण, डांबरीकरण व काँक्रिटीकरण करणे आणि गटर्स बांधणे याकरिता 2515 योजनेमधून वीस लाख रुपयेच्या कामांचा देखील आज शुभारंभ करण्यात आला.',
  '०४ ऑक्टोबर २०२४ सांगरूळ, म्हारुळ, बहिरेश्वर, कोगे, एम.एस.सी.बी स्टेशन ते मसोबा देवालय रस्ता सुधारसाठी 70 लाख रुपये, सांगरूळ येथील जोतिबा मंदिर देवालय परिसर सुशोभीकरण करणे, सभा मंडप बांधणे व इतर सोयी सुविधांसाठी 25 लाखाच्या मंजूर कामांचा शुभारंभ करण्यात आला.',
  '०५ ऑक्टोबर २०२४ चिंरे, मुक्कामी, कोकानदी, हतुर, मुरुळकी, देंवे, महदगे पाकुन येती फाटा, बाणगं, कोके, आवडे च, विजोळे ते शिंगाळ फाडयाला मिळळधारी मुख्य जिल्हा मार्ग यामधये रस्ते मडळातीकरण व रोडवायेरण करण्यासाठी ३ कोटी रुपये मंजूर विकासकामाचा शुभारंभ करण्यात आला.',
  '०७ ऑक्टोबर २०२४ भूयेवाडी, धुंये, मोटारवाडी, सादळे-मादळे, प्रयाग चिखली या ठिकाणी कोलधणींच्या मंजूर विकासकामांचा शुभारंभ करण्यात आला.',
  '०७ ऑक्टोबर २०२४ वरणगे, पाडळी बुद्रुक, पडळवाडी, वडणगे, वडणगे-निगवे रस्ता, निगवे दुमाला या ठिकाणी कोलधींच्या मंजूर विकासकामांचा शुभारंभ करण्यात आला.',
  '१० ऑक्टोबर २०२४, खडुळे, लोंघे, तिसंगी पैकी बालेवाडी, मार्गेवाडी-मंदुर रस्ता सुधारणा, खोकुर्ले फाटा-कोलीक गोठणे रस्ता सुधारणा, असंडोली, वेसर्डे, निवडे पैकी मुसलमानवाडी ते या ठिकाणी कोलधणींच्या मंजूर विकासकामांचा शुभारंभ करण्यात आला.',
  '१४ ऑक्टोबर २०२४, धुंदवडे पैकी गौतम नगर, खेरिवडे, कडवे पैकी मुसलमानवाडी, बावेली, कातळी, गगनबावडा, वेतवडे, असळज इ. ठिकाणी कोलधणींच्या मंजूर विकासकामांचा शुभारंभ करण्यात आला.',
  '15 october 2024 शिरोली दुमाला येथे मंजूर विविध विकासकामांचा शुभारंभ करण्यात आला.',
  'कळे येथील मुख्य बाजारपेठेतील रस्त्यासाठी ७ कोटी २५ लाख रुपये मंजूर कामाचे भूमिपूजन व उद्घाटन करण्यात आले.',
  'वडणगे येथील शिवपार्वती तलावासाठी मंजूर १४ कोटी ९८ लाख रुपये कामाचा भूमिपूजन व उद्घाटन समारंभ पार पडला.',
  'शिंगणापूर येथे नळ पाणीपुरवठा योजनेच्या ४ कोटी ७५ लाख रुपये मंजुर निधीचा भूमिपूजन व उद्घाटन सोहळा माझ्या उपस्थितीत पार पडला. शिंगणापूरच्या जनतेसाठी नळ पाणीपुरवठा योजनेचे महत्त्व खूप आहे, त्यामुळे निधी मंजूर होऊन भूमिपूजन झाले.',
  'श्री.चाळकोबा ग्रामीण पतसंस्थेच्या केर्ले येथील नूतन इमारत उद्घाटन प्रसंगी उपस्थित होतो. त्यानंतर नागदेववाडी येथील विकास काम उद्घाटनाबरोबरच, जून 2024 ते सप्टेंबर 2024 पर्यंत संजय गांधी व श्रावण बाळ योजनेअंतर्गत 2186 लाभार्थ्यांना मंजुरी पत्र वाटप कार्यक्रम.',
  'सुळे-आकुर्डे पुलासाठी ७ कोटी ५० लाख रुपये मंजूर कामाचा भूमिपूजन व उद्घाटन करण्यात आले.'
];

const developmentWorks = developmentWorksRaw.map((work, index) => ({
  id: index,
  ...parseDevelopmentWork(work)
}));

export default function Projects() {
  const [selectedWork, setSelectedWork] = React.useState(null);
  const cardRefs = React.useRef({});

  const handleCardClick = (index) => {
    setSelectedWork(index);
  };

  const handleBackClick = () => {
    const workIndex = selectedWork;
    setSelectedWork(null);
    // Scroll to the card after state update
    setTimeout(() => {
      if (cardRefs.current[workIndex]) {
        cardRefs.current[workIndex].scrollIntoView({ 
          behavior: 'smooth', 
          block: 'center' 
        });
      }
    }, 100);
  };

  // Full-page modal view
  if (selectedWork !== null) {
    return (
      <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
        {/* Orange header */}
        <div className="bg-orange-600 text-white py-4 sticky top-0 z-10 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
            <button
              onClick={handleBackClick}
              className="inline-flex items-center gap-2 text-white hover:text-orange-100 transition"
            >
              <FiArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-center text-xl sm:text-2xl font-bold flex-1">विकास कामाचे फोटो</h1>
            <div className="w-6"></div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
          {/* Work Description */}
          <div className="mb-8 bg-white rounded-lg shadow-lg p-6 border-l-4 border-orange-600">
            <p className="text-slate-700 text-base leading-relaxed">{developmentWorks[selectedWork]}</p>
          </div>

          {/* Photos Section - Placeholder for now */}
          <div className="bg-gradient-to-br from-orange-50 to-white border-2 border-orange-200 rounded-xl shadow-lg p-8 text-center">
            <p className="text-slate-600 text-lg">फोटो लवकरच उपलब्ध होतील...</p>
            <p className="text-slate-500 text-sm mt-2">Photos coming soon...</p>
          </div>

          {/* Back button */}
          <div className="mt-8 text-center">
            <button
              onClick={handleBackClick}
              className="inline-flex items-center gap-2 px-8 py-3 bg-orange-600 text-white hover:bg-orange-700 transition font-medium rounded-lg shadow-lg"
            >
              <FiArrowLeft className="w-5 h-5" />
              मागे जा
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main list view
  return (
    <section id="development" className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-orange-50/30 to-slate-50 scroll-mt-16">
      <Container size="lg">
        <SectionHeader 
          title="विकास कामे"
          subtitle="विकास कामांची गंगा प्रत्येक गावागावात घराघरामध्ये पोहोचली"
        />


        {/* Development Works List */}
        <div className="space-y-6">
          {developmentWorks.map((work, index) => (
            <motion.div
              key={work.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
            >
              <Card
                ref={(el) => cardRefs.current[index] = el}
                variant="elevated"
                hoverable
                className="border-l-4 border-orange-600 group"
              >
                <Card.Body padding="lg">
                  {/* Work description */}
                  <p className="text-slate-700 text-base leading-relaxed mb-4">{work.text}</p>
                  
                  {/* Action button */}
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-slate-500">
                      विकास कार्य #{index + 1}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleCardClick(index)}
                      className="group-hover:translate-x-1 transition-transform"
                    >
                      फोटो पहा →
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
