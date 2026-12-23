"use client"
import {Component} from "./list/list";
import styles from "./product.module.css";
import { useLang } from "../i18n/LangContext";
export function Product(){
    const { t } = useLang();


    // 画像とリンク（文は i18n/ja.ts・en.ts の products、同じ順番）
    const links=[
        {img:"/picture/tello.png",url:"https://github.com/Tkaki-W/Tello-Control-with-AR-Marker"},
        {img:"/picture/portfolio.png", url:"https://github.com/Tkaki-W/Portfolio/tree/master"},
        {img:"/picture/gokumonkyou.jpg", url:"https://github.com/Tkaki-W/Processing_project"},
        {img:"/picture/mario.png", url:"/webcontents_mario/WebContents/html/index.html"},
        {img:"/picture/recog.png", url:"https://github.com/Tkaki-W/realtime_face_recognition/tree/master" },
        {img:"/picture/setagora.avif", url:"https://www.youtube.com/playlist?list=PLs3HQt4i0yljAM-fAEQEsVenTYD_Nga0d"},
        {img:"/picture/fps.png", url:"https://github.com/Tkaki-W/unity-project?tab=readme-ov-file"}
    ]
    const data = links.map((l, i) => ({ ...l, ...t.products[i] }));
    return(
        <div>
                <a id="product"></a>
                <h2 className={styles.title}>{t.productTitle}</h2>
                <div className={styles.product}>
                <Component arraies = {data}/>
                </div>
        </div>  
    );
}