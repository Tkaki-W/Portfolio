"use client"
import {Component} from "../product/list/list";
import styles from "../product/product.module.css";
import { useLang } from "../i18n/LangContext";

export function Research(){
    const { t } = useLang();

    // 画像とリンク（文は i18n/ja.ts・en.ts の research、同じ順番）
    const links=[
        {img:"/picture/tumor_robot.png",url:"https://github.com/Tkaki-W/integrated_paper"},
        {img:"/picture/startdash.jpg",url:"https://github.com/Tkaki-W/StartDash"},
    ]
    const data = links.map((l, i) => ({ ...l, ...t.research[i] }));
    return(
        <div>
            <a id="research"></a>
            <h2 className={styles.title}>{t.researchTitle}</h2>
            <div className={styles.product}>
                <Component arraies={data} large/>
            </div>
        </div>
    );
}
