"use client"
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import styles from "./aboutme.module.css";
import { slideInFromBottom } from "../history/variants";
import { useLang } from "../i18n/LangContext";

// 趣味の写真。増やすときは public/picture に入れて、ここに1行足す
const photos = [
    "/picture/travel_pyramid.jpg",
    "/picture/bad.jpg",
    "/picture/travel_balloon.jpg",
    "/picture/guitar.jpg",
    "/picture/rockin.jpg",
];
// 枚数が少ないとスライダーが一周できないので、8枚以上になるまで繰り返す
const slides = Array.from({ length: Math.ceil(8 / photos.length) }, () => photos).flat();

export default function Aboutme(){
    const { t } = useLang();
    const show = { variants: slideInFromBottom, initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.2 } };

    return(
        <div className={styles.aboutme}>
            <h1 className={styles.index}>About me</h1>

            <motion.section {...show} transition={{ duration: 0.6, ease: "easeOut" }}
                className="mx-[10%] mt-12 grid items-center gap-8 md:grid-cols-[2fr_3fr] md:gap-12">
                <img src="/picture/profile.jpg" alt={t.profileAlt} className="w-full max-w-sm mx-auto aspect-[7/8] object-cover rounded-xl shadow-md"/>
                <div>
                    <h2>{t.greetingTitle}</h2>
                    <div className="mt-6 flex flex-col gap-4 leading-7">
                        {t.greeting.map((line, i) => <p key={i}>{line}</p>)}
                    </div>
                </div>
            </motion.section>

            <motion.section {...show} transition={{ duration: 0.6, ease: "easeOut" }} className="mx-[10%] mt-24 pb-24">
                <h2>{t.hobbyTitle}</h2>
                <div className="mt-6 leading-7">
                    {t.hobby.map((line, i) => <p key={i}>{line}</p>)}
                </div>
                <Swiper
                    className="mt-8 [--swiper-navigation-color:white] [--swiper-navigation-size:28px] [&_.swiper-button-next]:drop-shadow-lg [&_.swiper-button-prev]:drop-shadow-lg"
                    modules={[Autoplay, Navigation]}
                    autoplay={{ delay: 3000, disableOnInteraction: false }}
                    navigation
                    loop
                    spaceBetween={20}
                    slidesPerView={1}
                    breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
                >
                    {slides.map((src, i) => (
                        <SwiperSlide key={i}>
                            <img src={src} alt="" className="h-[260px] w-full rounded-xl object-cover"/>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </motion.section>
        </div>
    )
}
