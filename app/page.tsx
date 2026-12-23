"use client"

import styles from "./page.module.css";
import {BlobBackground} from "./top_page/top_page";
import {History} from "./history/history";
import {Research} from "./research/research";
import {Product} from "./product/product";

// app/page.tsx
export default function HomePage() {
  return(
      <div className={styles.main}>
          <BlobBackground />
          <Research/>
          <Product/>
          <History/>
      </div>
  );
}