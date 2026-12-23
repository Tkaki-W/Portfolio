"use client"
import { motion } from 'framer-motion';
import styles from "./aboutme.module.css";
import { slideInFromBottom } from "../history/variants";
import { useLang } from "../i18n/LangContext";

// 趣味の写真（文は i18n/ja.ts・en.ts の hobbies、同じ順番）
const hobbyImages = ["/picture/bad.jpg", "/picture/guitar.jpg", "/picture/rockin.jpg"];

export default function Aboutme(){
    const { t } = useLang();
    const show = { variants: slideInFromBottom, initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.2 } };

    return(
        <div className={styles.aboutme}>
            <h1 className={styles.index}>About me</h1>

            <motion.section {...show} transition={{ duration: 0.6, ease: "easeOut" }}
                className="mx-[10%] mt-12 grid items-center gap-8 md:grid-cols-[2fr_3fr] md:gap-12">
                <img src="/picture/profile.jpg" alt={t.profileAlt} className="w-full max-w-sm mx-auto aspect-[4/5] object-cover rounded-xl shadow-md"/>
                <div>
                    <h2>{t.greetingTitle}</h2>
                    <div className="mt-6 flex flex-col gap-4 leading-7">
                        {t.greeting.map((line, i) => <p key={i}>{line}</p>)}
                    </div>
                </div>
            </motion.section>

            <section className="mx-[10%] mt-24 pb-24">
                <h2>{t.hobbyTitle}</h2>
                <div className="mt-8 grid gap-5 sm:grid-cols-3">
                    {t.hobbies.map((h, i) => (
                        <motion.div key={i} {...show} transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
                            className="overflow-hidden rounded-lg border border-gray-200 bg-white text-gray-900 shadow-md">
                            <img src={hobbyImages[i]} alt={h.title} className="h-[200px] w-full object-cover"/>
                            <div className="p-6">
                                <h3>{h.title}</h3>
                                <p className="mt-3 text-gray-700">{h.body}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    )
}
