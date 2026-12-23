"use client"

import {History_test} from "./map_slider/map_slider";
import styles from './page.module.css';
import { useLang } from "../i18n/LangContext";

export  function History() {

  const { t } = useLang();

  return (
    <div>
      <a id="history" ></a>
      <h2 className={styles.title}>{t.historyTitle}</h2>
      <div className ={styles.history}>
          <History_test entries={t.history}/>
      </div>
    </div>
  );
}