import React from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

const reels = [
"https://res.cloudinary.com/datklzcrj/video/upload/v1782204994/chaudharysachin961_20260623_141531_339_qpyzfp.mp4",
"https://res.cloudinary.com/datklzcrj/video/upload/v1782204948/chaudharysachin961_20260623_141528_565_m95qgx.mp4",
"https://res.cloudinary.com/datklzcrj/video/upload/v1782204930/chaudharysachin961_20260623_141420_428_cpwary.mp4",
"https://res.cloudinary.com/datklzcrj/video/upload/v1782204862/chaudharysachin961_20260623_141430_745_tky8kw.mp4",
"https://res.cloudinary.com/datklzcrj/video/upload/v1782204828/chaudharysachin961_20260623_141357_565_denjcv.mp4",
"https://res.cloudinary.com/datklzcrj/video/upload/v1782204846/chaudharysachin961_20260623_141408_147_nrqqd4.mp4",
"https://res.cloudinary.com/datklzcrj/video/upload/v1782204890/chaudharysachin961_20260623_141435_684_umydxw.mp4",
"https://res.cloudinary.com/datklzcrj/video/upload/v1782204928/chaudharysachin961_20260623_141426_302_ccpkp6.mp4",
"https://res.cloudinary.com/datklzcrj/video/upload/v1782204849/chaudharysachin961_20260623_141414_429_e3ug4y.mp4",
];

export default function Gallery() {
return ( <section
   id="gallery"
   className="relative py-28 overflow-hidden"
 >
{/* Background Glow */} <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-lime-400/5 blur-[180px]" />


  <div className="relative z-10 max-w-7xl mx-auto px-6">

    {/* Heading */}
    <div className="max-w-3xl mb-16">

      <span className="text-lime-400 uppercase tracking-[4px] text-sm font-semibold">
        Transformations
      </span>

      <h2 className="text-4xl md:text-6xl font-extrabold mt-4 leading-tight">
        REAL PEOPLE.
        <span className="block text-lime-400">
          REAL TRANSFORMATIONS.
        </span>
      </h2>

      <p className="text-gray-400 text-lg mt-6 max-w-2xl">
        Every transformation is built through consistency,
        discipline and the right guidance. Here are some
        real training moments.
      </p>

    </div>

    {/* Reels Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

      {reels.map((video, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.05 }}
          className="group relative overflow-hidden rounded-[28px] border border-white/10"
        >

          <video
            src={video}
            autoPlay
            muted
            loop
            playsInline
            className="
              aspect-[9/16]
              w-full
              object-cover
              transition-all
              duration-700
              group-hover:scale-105
            "
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

          {/* Play Button */}
          <div className="absolute bottom-5 left-5">

            <div className="w-12 h-12 rounded-full bg-lime-400 flex items-center justify-center shadow-lg">
              <Play
                size={18}
                fill="currentColor"
                className="text-black ml-1"
              />
            </div>

          </div>

          {/* Reel Label */}
          <div className="absolute bottom-5 right-5">

            <span className="text-xs uppercase tracking-wider text-white/80">
              Transformation #{index + 1}
            </span>

          </div>

        </motion.div>
      ))}

    </div>

  </div>
</section>


);
}
