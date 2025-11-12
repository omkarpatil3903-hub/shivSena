import React from 'react';
import { FiArrowLeft, FiShare2, FiCalendar, FiMapPin, FiUsers } from 'react-icons/fi';
import { motion } from 'framer-motion';
import Card from './ui/Card.jsx';
import Button from './ui/Button.jsx';
import SectionHeader from './ui/SectionHeader.jsx';
import Container from './ui/Container.jsx';
import ThoranchyaBhetiImg from '../assets/images/थोरांच्या भेटी.jpg';
import ModiImg from '../assets/images/modi.jfif';
import MahapurImg from '../assets/images/mahapur.gif';
import YuvakKridaImg from '../assets/images/yuvak krida.jpg';
import VikasKameImg from '../assets/images/vikaskame.jpg';
import SamajikImg from '../assets/images/samajik.jpg';
import FutureYojanaImg from '../assets/images/futured-yojana.jpg';
import AndolaneImg from '../assets/images/andolane.jpg';
import MahilaVikasImg from '../assets/images/mahila-vikas.jpg';
import SahakarImg from '../assets/images/sahakar.jpg';
import ShaikshanikImg from '../assets/images/shaikshanik.jpg';
import TollImg from '../assets/images/toll.jpg';
import Year2012_13Img from '../assets/images/2012-2013.jpg';
import GulAndolanImg from '../assets/images/gul-andolan2014.jpg';
import Year2010_11Img from '../assets/images/2010-11.jpg';
import Year2011_12Img from '../assets/images/2011-12.jpg';
import Year2009_10Img from '../assets/images/2009-10.jpg';
import YuvakNext2Img from '../assets/images/yuvak-next2.jpg';
import YuvakNext4Img from '../assets/images/yuvak-next4.jpg';
import KridaBhumiPujanImg from '../assets/images/kridabhumipujan.jpg';
import LazimDholImg from '../assets/images/lazim-dhol.jfif';
import KustiImg from '../assets/images/kusti.jpg';
import NembajiImg from '../assets/images/nembaji.jpg';
import VyayamshalaSahityaImg from '../assets/images/Vyayamshala Sahitya.jfif';
import ShashikantNarakeShootingImg from '../assets/images/Shashikant Narake Shooting Spardha.jfif';
import NigaveKridaSankulImg from '../assets/images/Nigave Krida Sankul.jfif';


const meetings = [
  {
    id: 1,
    title: 'धर्मगुरु',
    category: 'धर्मगुरु',
    image: ThoranchyaBhetiImg,
    desc: 'धर्मगुरु, सामाजिक, क्रि.डा, महिला सशक्तीकरण इत्यादी उपक्रम...',
    details: [
      {
        caption: 'मा. शिवसेना प्रमुख स्वर्गीय बाळासाहेब ठाकरे यांच्या सोबत',
        image: ThoranchyaBhetiImg
      },
      {
        caption: 'प्रधानमंत्री नरेंद्र मोदींच्या सोबत',
        image: ModiImg
      }
    ]
  },
  {
    id: 2,
    title: 'महापूर',
    image: MahapurImg,
    desc: 'जुलै २०१९ मध्ये कोल्हापूर जिल्यातील सर्व नद्यांना आलेल्या महापूरात बचाव कार्य',
    details: [
      {
        caption: 'महापूर बचाव कार्य',
        image: MahapurImg
      }
    ]
  },
  {
    id: 3,
    title: 'युवक व क्रिडा',
    category: 'क्रिडा',
    image: YuvakKridaImg,
    desc: 'खेळांच्या माध्यमातून सध्याची पिढी सशक्त करण्यासाठी कुस्ती,फुटबॉल तसेच पारंपारीक लाठी-काठी अशा खेळांना प्रोत्साहन दिले',
    fullInfo: [
      'हिंदकेसरी श्रीमती खंडेकरांचे व हिंदकेसरी दिनानाथ सिंह यांना आंतरराष्ट्रीयपासुनची मुख्यमंत्री सहाय्यता निधीमधून "सन्मान पत्र" व्दारा सन्मानीत केले.',
      'हिंदकेसरी व महाराष्ट्र केसरी मल्लांचे मानवनामध्ये वाढ करने घेतली.',
      'आंतरराष्ट्रीय खेळाडू श्री. निजाम शिंदे, हणमंतराडी, तां. करवीर यांना शासकीय सेवेत स्थान देण्यात आले.',
      'पै. प्रवास पाटील कुस्ती सुकान - कुस्ती-कबड्डी कार्यक्रमामार्फत कुस्ती संकुलाची उभारणी केल त्यामध्ये अनुभवी व्यायामशाळा व निवासी व्यवस्थेची सोय, तसेच तेथ प्रशिक्षणकाकडून प्रशिक्षण, परिसरातून आंतरराष्ट्रीय दर्जाचे पैलवान घडविण्याचे काम कुस्ती संकुलामार्फत सुरु.',
      'के. दलितकांत नरके शहीद रेंज ची स्थापना - सध्या या रेंजेचे चार खेळाडू स्पर्धा अॅथलेटीक ऑफ इंडिया (साई) कडे प्रशिक्षण घेत आहेत.',
      'के. डी.सी. नरके अर्धमॅरेथॉन स्पर्धा - गेली ३१ वर्ष नवोदित खेळाडूंची जिल्हास्तरीय संस्थेची आयोजन.',
      'ग्रामीण भागातील मुलांमध्ये फुटबॉल खेळविपर्गी आवड निर्माण होण्यासाठी दरवर्षी कृषिडेचे के. डी.सी.नरके फुटबॉल चषक स्पर्धेचे आयोजन करण्यात येते.',
      'मातारसंघातील तालीम व व्यायामशाळेची उभारणी व व्यायाम साहित्य वाटप.'
    ],
    details: [
      {
        caption: 'आगाव येथे इस्पात क्रिकेट कार्य',
        image: YuvakKridaImg
      },
      {
        caption: '६० व्या वर्षी कुस्तीचा तालीम घेणे व आवाहन',
        image: YuvakNext2Img
      },
      {
        caption: 'क्रिडा सामग्री कुस्ती स्पर्धेचे वाटप',
        image: YuvakKridaImg
      },
      {
        caption: 'संस्कृती मार्फत युवकांना उत्तम मार्गदर्शन',
        image: LazimDholImg
      },
      {
        caption: 'डि.व्ही. काळे कुस्ती स्पर्धेचा पाहिले कुस्ती युद्ध',
        image: YuvakNext4Img
      },
      {
        caption: 'बारडे ते काळे कुस्ती स्पर्धा आयोजन लाभार्थी लाभ',
        image: KustiImg
      },
      {
        caption: 'मुख्यमंत्री युवक स्वाभिमान योजना',
        image: KridaBhumiPujanImg
      },
      {
        caption: 'नेमबाजांना प्रोत्साहन मिळनेसाठी नेमबाजी स्पर्धेचे आयोजन तसेच शूटिंग रेंज ची उभारणी',
        image: NembajiImg
      },
      {
        caption: 'ग्रामीण भागातील तरुणांना अत्याधुनिक व्यायाम साहित्य उपलब्ध करून दिले',
        image: VyayamshalaSahityaImg
      },
      {
        caption: 'स्व. शशिकांत नरके यांच्या स्मरणार्थ नेमबाजी स्पर्धा',
        image: ShashikantNarakeShootingImg
      },
      {
        caption: 'निगावे येथे क्रिडा संकुलाची उभारणी',
        image: NigaveKridaSankulImg
      }
    ]
  },
  {
    id: 4,
    title: 'विकास कामे',
    category: 'सामाजिक',
    image: VikasKameImg,
    desc: 'विकास कामांची गंगा प्रत्येक गावागावात घराघरामध्ये पोहोचली',
    details: [
      {
        caption: 'विकास कामांची पाहणी',
        image: VikasKameImg
      }
    ]
  },
  {
    id: 5,
    title: 'सामाजिक',
    category: 'सामाजिक',
    image: SamajikImg,
    desc: 'जनतेसाठी संकटामध्ये मदतीसाठी धावून जावून सामाजिक बांधिलकी जोपासली',
    details: [
      {
        caption: 'सामाजिक कार्यक्रम',
        image: SamajikImg
      }
    ]
  },
  {
    id: 6,
    title: 'भविष्यातील योजना',
    image: FutureYojanaImg,
    desc: 'भविष्यामध्ये आपल्या प्रभागाचा सर्वांगीण विकास व्हावा या दृष्टीने काही योजनांचे नियोजन.',
    details: [
      {
        caption: 'भविष्यातील विकास योजना',
        image: FutureYojanaImg
      }
    ]
  },
  {
    id: 7,
    title: 'आंदोलने',
    category: 'राजकीय',
    image: AndolaneImg,
    desc: 'प्रशाषण व सरकारला जनतेच्या प्रश्नांची जाणीव करून देण्यासाठी अनेक आंदोलने केली',
    details: [
      {
        caption: 'जनआंदोलन',
        image: AndolaneImg
      }
    ]
  },
  {
    id: 8,
    title: 'महिला विकास',
    category: 'महिला',
    image: MahilaVikasImg,
    desc: 'महिलांसाठी बचत गट, सांकृतिक कार्यक्रम या सारख्यातून महिलांचा आर्थिक व सामाजिक विकास साधला आहे.',
    details: [
      {
        caption: 'महिला सशक्तीकरण कार्यक्रम',
        image: MahilaVikasImg
      }
    ]
  },
  {
    id: 9,
    title: 'सहकार',
    category: 'सामाजिक',
    image: SahakarImg,
    desc: 'सहकाराच्या माध्यमातून शेतकऱ्यांचे आर्थिक, सामाजिक सामूहिक रित्या सोडविले आहेत.',
    details: [
      {
        caption: 'सहकारी संस्था',
        image: SahakarImg
      }
    ]
  },
  {
    id: 10,
    title: 'शैक्षणिक',
    image: ShaikshanikImg,
    desc: 'हुशार व गुणवंत विद्यार्थ्यांचा सत्कार करून त्यांना प्रोत्साहन देण्याचे काम केले.',
    details: [
      {
        caption: 'विद्यार्थी सत्कार कार्यक्रम',
        image: ShaikshanikImg
      }
    ]
  },
  {
    id: 11,
    title: 'टोल विरोधी आंदोलन',
    image: TollImg,
    desc: 'टोल विरोधी आंदोलन',
    details: [
      {
        caption: 'टोल विरोधी आंदोलन',
        image: TollImg
      }
    ]
  },
  {
    id: 12,
    title: 'वर्ष २०१२-१३',
    image: Year2012_13Img,
    desc: 'स्थानिक जनतेच्या समस्या त्या त्या ठिकाणी जावून माहिती घेतली व त्याच्यावर तातडीने उपाय योजनाही आखल्या',
    details: [
      {
        caption: 'जनसंपर्क कार्यक्रम',
        image: Year2012_13Img
      }
    ]
  },
  {
    id: 13,
    title: 'गुळ आंदोलन',
    image: GulAndolanImg,
    desc: 'शेतकऱ्यांसाठी उभारलेले गुळ आंदोलन',
    details: [
      {
        caption: 'गुळ आंदोलन',
        image: GulAndolanImg
      }
    ]
  },
  {
    id: 14,
    title: 'वर्ष २०१०-११',
    image: Year2010_11Img,
    desc: '१५ ऑगस्ट २०१० रोजी निगावे दु.येथे क्रीडासंकुलाची पाहणी करून क्रीडाधिकारी राजेंद्र घाटगे यांच्याशी चर्चा केली.',
    details: [
      {
        caption: 'क्रीडासंकुल पाहणी',
        image: Year2010_11Img
      }
    ]
  },
  {
    id: 15,
    title: 'वर्ष २०११-१२',
    image: Year2011_12Img,
    desc: 'डोंगर उतारावर सामुहिक लोक सहयोगातून वुक्षरोपन करण्यात आले.',
    details: [
      {
        caption: 'वर्ष २०११-१२ कार्यक्रम',
        image: Year2011_12Img
      }
    ]
  },
  {
    id: 16,
    title: 'वर्ष २००९-१०',
    image: Year2009_10Img,
    desc: '२००८ च्या अति पर्जन्यामुळे वेसर्डे येथील तलाव फुटून झालेल्या नुकसानीची पाहणी करताना',
    details: [
      {
        caption: 'पूर नुकसान पाहणी',
        image: Year2009_10Img
      }
    ]
  }
];

export default function Services() {
  const [selectedMeeting, setSelectedMeeting] = React.useState(null);
  const cardRefs = React.useRef({});

  const handleCardClick = (meeting) => {
    setSelectedMeeting(meeting);
  };

  const handleBackClick = () => {
    const meetingId = selectedMeeting.id;
    setSelectedMeeting(null);
    // Scroll to the card after state update
    setTimeout(() => {
      if (cardRefs.current[meetingId]) {
        cardRefs.current[meetingId].scrollIntoView({ 
          behavior: 'smooth', 
          block: 'center' 
        });
      }
    }, 100);
  };

  // Detail page view - Full Screen Modal
  if (selectedMeeting) {
    return (
      <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
        {/* Orange header */}
        <div className="bg-orange-500 text-white py-4 sm:py-6 sticky top-0 z-10 shadow-md backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 flex items-center justify-between gap-2">
            <button
              onClick={handleBackClick}
              className="inline-flex items-center justify-center gap-2 text-white hover:text-orange-50 transition-all duration-200 hover:scale-105 min-w-[44px] min-h-[44px] -ml-2 sm:ml-0"
            >
              <FiArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-center text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold flex-1 tracking-tight px-2">{selectedMeeting.title}</h1>
            <div className="w-[44px] sm:w-6"></div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-6 sm:py-8 md:py-12">
          {/* Full Info Text (if available) */}
          {selectedMeeting.fullInfo && (
            <div className="mb-8 sm:mb-10 md:mb-12 bg-white rounded-lg sm:rounded-xl shadow-sm border border-slate-200 p-4 sm:p-6 md:p-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 mb-4 sm:mb-6">
                {selectedMeeting.id === 3 ? 'क्रिडा व युवक कल्याण' : selectedMeeting.id === 4 ? 'महत्वाची विकास कामे २०२४' : selectedMeeting.title}
              </h2>
              <ul className="space-y-2.5 sm:space-y-3">
                {selectedMeeting.fullInfo.map((info, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-orange-500 font-bold text-base sm:text-lg flex-shrink-0">•</span>
                    <p className="text-slate-700 text-sm sm:text-base md:text-lg leading-relaxed">{info}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Images Section - Grid Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {selectedMeeting.details.map((detail, i) => (
              <div key={i} className="bg-white rounded-lg sm:rounded-xl shadow-md overflow-hidden border border-orange-300/50 hover:shadow-xl hover:border-orange-400/70 hover:scale-[1.02] sm:hover:scale-105 transition-all duration-300">
                {/* Image */}
                <img
                  src={detail.image}
                  alt={detail.caption}
                  className="w-full h-48 sm:h-56 md:h-64 object-cover"
                />
                {/* Caption below image */}
                <div className="p-3 sm:p-4 md:p-5 text-center bg-gradient-to-br from-orange-50/80 to-white">
                  <p className="text-slate-700 text-sm md:text-base font-medium leading-relaxed">
                    {detail.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Share Button */}
          <div className="mt-6 sm:mt-8 text-center">
            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: selectedMeeting.title,
                    text: `${selectedMeeting.title} - चंद्रदीप नारके यांच्या कार्याची माहिती`,
                    url: window.location.href
                  }).catch((error) => console.log('Error sharing:', error));
                } else {
                  // Fallback: Copy link to clipboard
                  navigator.clipboard.writeText(window.location.href);
                  alert('लिंक कॉपी केली!');
                }
              }}
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 min-h-[44px] bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 transition-all duration-200 font-medium rounded-lg shadow-md hover:shadow-lg active:scale-95 sm:hover:scale-105 text-sm sm:text-base"
            >
              <FiShare2 className="w-4 h-4 sm:w-5 sm:h-5" />
              शेअर करा
            </button>
          </div>

          {/* Back button */}
          <div className="mt-4 sm:mt-6 text-center pb-6 sm:pb-8">
            <button
              onClick={handleBackClick}
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-2.5 sm:py-3 min-h-[44px] bg-orange-500 text-white hover:bg-orange-600 active:bg-orange-700 transition-all duration-200 font-medium rounded-lg shadow-md hover:shadow-lg active:scale-95 sm:hover:scale-105 text-sm sm:text-base"
            >
              <FiArrowLeft className="w-5 h-5" />
              मागे जा
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main grid view
  return (
    <section id="meetings" className="py-8 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-br from-slate-50 via-white to-orange-50/20 scroll-mt-16">
      <Container>
        <SectionHeader 
          title="थोरांच्या भेटी"
          subtitle="धर्मगुरु, सामाजिक, क्रिडा, महिला सशक्तीकरण इत्यादी उपक्रम"
        />

        {/* Grid of cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {meetings.map((meeting, index) => (
              <motion.div
                key={meeting.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                <Card
                  ref={(el) => cardRefs.current[meeting.id] = el}
                  variant="elevated"
                  hoverable
                  clickable
                  onClick={() => handleCardClick(meeting)}
                  className="group h-full flex flex-col transition-all duration-300 active:scale-[0.98] sm:hover:scale-[1.02]"
                >
                  <Card.Header gradient>
                    <h3 className="font-bold text-base sm:text-lg text-center py-1">{meeting.title}</h3>
                  </Card.Header>
                  
                  <div className="relative overflow-hidden">
                    <Card.Image
                      src={meeting.image}
                      alt={meeting.title}
                      aspectRatio="4/3"
                    />
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-all duration-300 flex items-end justify-center pb-3 sm:pb-4">
                      <span className="text-white font-semibold text-sm md:text-base transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">क्लिक करा →</span>
                    </div>
                  </div>
                  
                  <Card.Body padding="md" className="flex-1">
                    <p className="text-slate-600 text-xs sm:text-sm md:text-base text-center leading-relaxed line-clamp-3">
                      {meeting.desc}
                    </p>
                  </Card.Body>
                  
                  <Card.Footer className="flex justify-between items-center">
                    <div className="flex items-center gap-1 text-[10px] sm:text-xs text-slate-500">
                      <FiUsers className="w-3 h-3" />
                      <span>भेट</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCardClick(meeting);
                      }}
                      className="text-orange-500 hover:text-orange-600 active:text-orange-700 group-hover:translate-x-1 transition-all duration-200 text-xs sm:text-sm"
                    >
                      अधिक माहिती →
                    </Button>
                  </Card.Footer>
                </Card>
              </motion.div>
            ))}
        </div>
      </Container>
    </section>
  );
}
