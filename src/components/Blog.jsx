import React from 'react';
import { FiPlay, FiYoutube, FiExternalLink } from 'react-icons/fi';
import { motion } from 'framer-motion';
import Card from './ui/Card.jsx';
import SectionHeader from './ui/SectionHeader.jsx';
import Container from './ui/Container.jsx';

const videos = [
  { 
    title: 'विकास कामांचे उद्घाटन', 
    date: 'नुकतेच', 
    desc: 'चंद्रदीप नरके यांचा लाइव्ह कार्यक्रम.',
    videoId: 'y83HsBWoHCM'
  },
  { 
    title: ' जनसभा आणि संवाद ', 
    date: 'नुकतेच', 
    desc: 'चंद्रदीप नरके यांचा लाइव्ह कार्यक्रम.',
    videoId: 'hW4ahZMZRxY'
  },
  { 
    title: 'महापूर बचाव कार्य', 
    date: 'नुकतेच', 
    desc: 'चंद्रदीप नरके यांचा शॉर्ट्स व्हिडिओ.',
    videoId: 'MJ6APS8l7OQ'
  },
  { 
    title: 'कार्यक्रम व्हिडिओ', 
    date: 'नुकतेच', 
    desc: 'चंद्रदीप नरके यांचा कार्यक्रम.',
    videoId: '25bhrI0K_uY'
  },
  { 
    title: 'Live कार्यक्रम ३', 
    date: 'नुकतेच', 
    desc: 'चंद्रदीप नरके यांचा लाइव्ह कार्यक्रम.',
    videoId: 'z_KRgUBHMnc'
  },
  { 
    title: 'Live कार्यक्रम ४', 
    date: 'नुकतेच', 
    desc: 'चंद्रदीप नरके यांचा लाइव्ह कार्यक्रम.',
    videoId: 'zqOlJMYwx54'
  },
  
];

export default function Blog() {
  return (
    <section id="videos" className="py-8 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-br from-red-50/30 to-slate-50 scroll-mt-16">
      <Container>
        <SectionHeader
          title="व्हिडिओ गॅलरी"
          subtitle="कार्यक्रम आणि उपक्रमांचे व्हिडिओ"
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video, index) => (
            <motion.div
              key={video.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card variant="elevated" hoverable className="group h-full overflow-hidden">
                {video.videoId ? (
                  <a 
                    href={`https://www.youtube.com/watch?v=${video.videoId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block aspect-video relative overflow-hidden"
                  >
                    <img 
                      src={`https://img.youtube.com/vi/${video.videoId}/maxresdefault.jpg`}
                      alt={video.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                        <FiPlay className="w-8 h-8 text-white ml-1" />
                      </div>
                    </div>
                  </a>
                ) : (
                  <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-orange-600/20"></div>
                    <div className="relative w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition cursor-pointer">
                      <FiPlay className="w-8 h-8 text-orange-600 ml-1" />
                    </div>
                  </div>
                )}
                <Card.Body padding="md" className="bg-gradient-to-br from-red-50 to-white">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-red-600 font-semibold bg-red-100 px-2 py-1 rounded-full">{video.date}</span>
                    <FiExternalLink className="w-4 h-4 text-slate-400 group-hover:text-red-600 transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-red-600 transition-colors">{video.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{video.desc}</p>
                </Card.Body>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
