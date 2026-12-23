// app/layout.tsx
import { Analytics } from "@vercel/analytics/next"
import {Header} from "./header/header";
import {Component} from "./footer/footer";
import styles from "./page.module.css";
import "./globals.css"; 
import { LangProvider } from "./i18n/LangContext";


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={styles.html}>
      <body className={styles.body}>
        <LangProvider>
        <header>
          <Header/>
        </header>
        <main>
          {children}
          <Analytics />  
        </main>
        <footer>
          <Component />
        </footer>
        </LangProvider>
      </body>
    </html>
  )
}