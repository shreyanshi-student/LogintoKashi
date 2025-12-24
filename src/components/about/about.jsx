import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

import aboutMainImg from '../../assets/images/about/photography-women.jpg';
import bannerImg from '../../assets/images/about/photography-from-boat.jpg';
import varanasiVideo from '../../assets/videos/varanasi-ghats.mp4';

import img1 from '../../assets/images/visitor/visitor-1.jpeg';
import img2 from '../../assets/images/visitor/visitor-2.jpeg';
import img3 from '../../assets/images/visitor/visitor-3.jpeg';
import img4 from '../../assets/images/visitor/visitor-4.jpeg';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

const About = () => {
  return (
    <div className="text-gray-800 overflow-hidden">

      {/* ================= Banner ================= */}
      {/* <section
        className="relative h-[70vh] bg-cover bg-left flex items-center justify-center"
        style={{ backgroundImage: `url(${bannerImg})` }}
      >
        <div className="absolute inset-0 bg-black/60" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center text-white px-6"
        >
          <h1 className="text-4xl md:text-6xl font-bold tracking-wide">
            About Spiritual Trails
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-200">
            Sacred journeys through Kashi, Ayodhya & Prayagraj.
          </p>
        </motion.div>
      </section> */}

      {/* ================= Video Section ================= */}
      <section className="relative h-[80vh] overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute w-full h-full object-cover"
        >
          <source src={varanasiVideo} type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/60" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 text-white"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            About Spiritual Trails
          </h2>
          <p className="max-w-3xl text-lg text-gray-200 mb-8">
            Sacred journeys through Kashi, Ayodhya & Prayagraj.
          </p>

          {/* <motion.a
            href="/contact"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="relative px-10 py-4 rounded-full bg-yellow-500 text-black font-semibold shadow-lg overflow-hidden group"
          >
            <span className="relative z-10">Plan Your Journey</span>
            <span className="absolute inset-0 bg-yellow-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></span>
          </motion.a> */}
        </motion.div>
      </section>

      {/* ================= About Us ================= */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

          <motion.img
            src={aboutMainImg}
            alt="About"
            className="rounded-2xl shadow-xl w-full object-cover"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          />

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6 text-blue-800">
              Who We Are
            </h2>

            <p className="text-lg text-gray-600 mb-4">
              We are spiritual travel experts devoted to connecting pilgrims with
              India’s eternal heritage and sacred traditions.
            </p>

            <p className="text-lg text-gray-600 mb-6">
              From the ghats of Kashi to Ram Janmabhoomi and Sangam, we guide you
              with reverence and care.
            </p>

            <motion.a
              href="/contact"
              whileHover={{ scale: 1.08 }}
              className="inline-block px-8 py-3 bg-blue-700 text-white rounded-full shadow-lg hover:bg-blue-800"
            >
              Contact Us
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* ================= Image Carousel ================= */}
      <section className="py-20 bg-yellow-50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-10">
            Blessed Travel Memories
          </h2>

          <Swiper
           modules={[Autoplay, Pagination]}
      spaceBetween={20}
      slidesPerView={3}
      autoplay={{ delay: 2500, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      loop
      breakpoints={{
        0: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
      }}
          >
            {[img1, img2, img3, img4].map((img, i) => (
              <SwiperSlide key={i}>
                <img
                  src={img}
                  alt="Varanasi"
                  className="w-full h-[300px] object-cover rounded-xl shadow-lg"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* ================= Why Choose Us ================= */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">
            Why Choose Spiritual Trails?
          </h2>

          <div className="grid md:grid-cols-3 gap-10 text-left">
            {[
              ['Tailored Pilgrimage', 'Personalized spiritual journeys for every devotee.'],
              ['Local Experts', 'Authentic guidance from local spiritual experts.'],
              ['Trusted Service', 'Thousands of satisfied pilgrims worldwide.']
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                viewport={{ once: true }}
                className="p-8 rounded-xl bg-yellow-50 shadow-md hover:shadow-xl"
              >
                <h4 className="text-xl font-semibold text-blue-700 mb-3">
                  {item[0]}
                </h4>
                <p className="text-gray-600">{item[1]}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
