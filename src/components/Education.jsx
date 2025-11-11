import React from "react";
import {
  FiAward,
  FiBook,
  FiStar,
  FiUsers,
  FiTrendingUp,
  FiCheckCircle,
} from "react-icons/fi";
import { motion } from "framer-motion";
import Card from "./ui/Card.jsx";
import SectionHeader from "./ui/SectionHeader.jsx";
import Container from "./ui/Container.jsx";
import shaikshanik1 from "../assets/images/shaikshanik1.jpg";
import shaikshanik2 from "../assets/images/shaikshanik2.jpg";

export default function Education() {
  const stats = [
    {
      icon: FiBook,
      label: "शाळा व कॉलेज",
      count: "9",
      color: "bg-orange-100 text-orange-700",
    },
    {
      icon: FiUsers,
      label: "विद्यार्थी सत्कार",
      count: "500+",
      color: "bg-green-100 text-green-700",
    },
    {
      icon: FiAward,
      label: "शिष्यवृत्ती",
      count: "100+",
      color: "bg-purple-100 text-purple-700",
    },
    {
      icon: FiTrendingUp,
      label: "वर्षांचा अनुभव",
      count: "25+",
      color: "bg-blue-100 text-blue-700",
    },
  ];

  return (
    <section
      id="education"
      className="py-8 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-br from-orange-50/30 to-slate-50 scroll-mt-16"
    >
      <Container>
        <SectionHeader
          title="शैक्षणिक कार्य"
          subtitle="हुशार व गुणवंत विद्यार्थ्यांचा सत्कार करून त्यांना प्रोत्साहन देण्याचे काम केले"
        />

        {/* Highlighted Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <Card
            variant="elevated"
            className="bg-gradient-to-r from-orange-50 to-amber-50 border-l-4 border-orange-600"
          >
            <Card.Body padding="lg">
              <h3 className="text-2xl sm:text-3xl font-bold text-center text-orange-600 mb-2">
                प्रौत्साहन ... नवी पिढी घडविण्यासाठी
              </h3>
              <p className="text-center text-slate-600 text-lg">
                शिक्षणाच्या माध्यमातून समाज बदल
              </p>
            </Card.Body>
          </Card>
        </motion.div>

        {/* Photo Gallery */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">
            फोटो गॅलरी
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card variant="elevated" hoverable className="group h-full">
                <div className="relative overflow-hidden">
                  <img
                    src={shaikshanik1}
                    alt="महाराष्ट्र लोकसेवा आयोग"
                    loading="lazy"
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <Card.Body
                  padding="md"
                  className="bg-gradient-to-br from-orange-50 to-white"
                >
                  <p className="text-slate-700 text-base leading-relaxed text-center">
                    महाराष्ट्र लोकसेवा आयोग परिक्षेत यशस्वी विद्यार्थी
                    विद्यार्थिनींशी चर्चा करताना
                  </p>
                </Card.Body>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card variant="elevated" hoverable className="group h-full">
                <div className="relative overflow-hidden">
                  <img
                    src={shaikshanik2}
                    alt="शिष्यवृत्ती परीक्षा"
                    loading="lazy"
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <Card.Body
                  padding="md"
                  className="bg-gradient-to-br from-orange-50 to-white"
                >
                  <p className="text-slate-700 text-base leading-relaxed text-center">
                    इयत्ता १ ली व १० वी शिष्यवृत्ती परीक्षेत गुणवत्ता यादीत
                    आलेल्या विद्यार्थी विद्यार्थिनीचा सत्कार
                  </p>
                </Card.Body>
              </Card>
            </motion.div>
          </div>
        </div>

        {/* Key Achievements */}
        <Card variant="elevated" className="border-t-4 border-orange-600">
          <Card.Header gradient>
            <h3 className="text-xl sm:text-2xl font-bold text-center">
              प्रमुख कामगिरी
            </h3>
          </Card.Header>
          <Card.Body padding="lg">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">
                  ✓
                </span>
                <span className="text-slate-700 text-base leading-relaxed">
                  कुंभी कासारी परिसरात दोन कॉलेजेस व सात शाळा सुरू करून
                  शिक्षणाचा प्रसार केला.
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">
                  ✓
                </span>
                <span className="text-slate-700 text-base leading-relaxed">
                  शिवाजी विद्यापीठ विद्यार्थी कौन्सिल वेअरमनशिपच्या निवडणुका सन
                  १९८९ पासून माझ्या मार्गदर्शनाबाली जिंकत आली.
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 transition-colors"
              >
                <span className="text-orange-600 font-bold text-xl mt-0.5 flex-shrink-0">
                  ✓
                </span>
                <span className="text-slate-700 text-base leading-relaxed">
                  महाराष्ट्र राज्यातील स्पर्धा परिक्षेमध्ये सहभागी होणाऱ्या
                  युवकांची वयोमर्यादा वाढवून मिळावी यासाठी प्रयत्नशील.
                </span>
              </motion.div>
            </div>
          </Card.Body>
        </Card>
      </Container>
    </section>
  );
}
