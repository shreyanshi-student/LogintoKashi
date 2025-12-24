import React from 'react';
import img1 from '../../../assets/images/varanasi/VishwanathDwar.jpeg'; // Sunrise Boat Ride
import img2 from '../../../assets/images/varanasi/GangaArti2.jpeg'; // Ganga Aarti
import img3 from '../../../assets/images/varanasi/SiberianBirdView.jpeg'; // Streets of Varanasi

const VaranasiHighlight = () => {
  return (
    // <section className="bg-yellow-50 py-16 px-6">
    //   <div className="max-w-7xl mx-auto">
    //     {/* Heading */}
    //     <div className="text-center mb-12">
    //       <h2 className="text-4xl font-bold text-yellow-800 mb-4">
    //         Discover the Soul of Varanasi
    //       </h2>
    //       <p className="text-gray-700 text-lg max-w-2xl mx-auto">
    //         Let the holy river guide your spirit and the timeless ghats awaken your soul. Varanasi is not just a city—
    //         it's an experience of life, death, and the divine.
    //       </p>
    //     </div>

    //     {/* Images Grid */}
    //     <div className="grid md:grid-cols-3 gap-6 mb-12">
    //       <img
    //         src={img1}
    //         alt="Sunrise Boat Ride in Varanasi"
    //         className="rounded-xl shadow-lg object-cover w-full h-64"
    //       />
    //       <img
    //         src={img1}
    //         alt="Ganga Aarti at Dashashwamedh Ghat"
    //         className="rounded-xl shadow-lg object-cover w-full h-64"
    //       />
    //       <img
    //         src={img1}
    //         alt="Spiritual Streets of Varanasi"
    //         className="rounded-xl shadow-lg object-cover w-full h-64"
    //       />
    //     </div>

    //     {/* Description and CTA */}
    //     <div className="text-center">
    //       <p className="text-gray-700 text-lg mb-6 max-w-3xl mx-auto">
    //         Watch the golden sunrise over the Ganges, walk the narrow alleys filled with chants and incense, and witness
    //         the hypnotic Ganga Aarti. In Varanasi, every moment feels like eternity.
    //       </p>
    //       <a
    //         href="/contact"
    //         className="inline-block bg-yellow-600 text-white font-semibold px-6 py-3 rounded-full shadow hover:bg-yellow-700 transition"
    //       >
    //         Book Your Spiritual Journey
    //       </a>
    //     </div>
    //   </div>
    // </section>
    <section className="bg-gradient-to-b from-pink-50 via-white to-yellow-50 py-20 px-6">
          <div className="max-w-7xl mx-auto">
            {/* Heading */}
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-pink-800 mb-4">
                Discover the Soul of Varanasi
              </h2>
              <p className="text-gray-700 text-lg max-w-2xl mx-auto">
                Let the holy river guide your spirit and the timeless ghats awaken your soul. Varanasi is not just a city—
            it's an experience of life, death, and the divine.
              </p>
            </div>
    
            {/* Image with captions */}
            <div className="grid md:grid-cols-3 gap-8 mb-14">
              <div className="group relative">
                <img
                  src={img1}
                  alt="Ram Mandir"
                  className="w-full h-64 object-cover rounded-xl shadow-lg group-hover:scale-105 transition duration-300"
                />
                <div className="absolute bottom-0 left-0 bg-pink-700 bg-opacity-80 text-white text-center w-full py-2 rounded-b-xl text-sm">
                  Vishwanath Dham
                </div>
              </div>
    
              <div className="group relative">
                <img
                  src={img2}
                  alt="Saryu River"
                  className="w-full h-64 object-cover rounded-xl shadow-lg group-hover:scale-105 transition duration-300"
                />
                <div className="absolute bottom-0 left-0 bg-yellow-700 bg-opacity-80 text-white text-center w-full py-2 rounded-b-xl text-sm">
                  Ganga Arti
                </div>
              </div>
    
              <div className="group relative">
                <img
                  src={img3}
                  alt="Dev Deepawali"
                  className="w-full h-64 object-cover rounded-xl shadow-lg group-hover:scale-105 transition duration-300"
                />
                <div className="absolute bottom-0 left-0 bg-pink-700 bg-opacity-80 text-white text-center w-full py-2 rounded-b-xl text-sm">
                  Boat Ride
                </div>
              </div>
            </div>
    
            {/* Description + CTA */}
            <div className="text-center">
              <p className="text-gray-700 text-lg mb-8 max-w-3xl mx-auto leading-relaxed">
              Watch the golden sunrise over the Ganges, walk the narrow alleys filled with chants and incense, and witness
            the hypnotic Ganga Aarti. In Varanasi, every moment feels like eternity.
              </p>
              <a
                href="/contact"
                className="inline-block bg-pink-600 hover:bg-pink-700 text-white font-semibold px-6 py-3 rounded-full shadow transition"
              >
                Book Your Spiritual Journey
              </a>
            </div>
          </div>
        </section>
    
  );
};

export default VaranasiHighlight;
