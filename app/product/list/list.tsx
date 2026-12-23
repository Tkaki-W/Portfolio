import styles from "./list.module.css"
import { Card } from "flowbite-react";
import { motion } from "framer-motion";
import { slideInFromBottom } from "../../history/variants";

type TimelineItem = {
  img: string;
  title: string;
  body: string;
  url:string;
  link?:string;
};

// ② props の型を“arraies”フィールド配列”として定義
type arrayProps = {
  arraies: TimelineItem[];
  large?: boolean; // 研究用。2列の大きいカードにする
};



export function Component({arraies, large}:arrayProps) {

  return (
    <div className={`grid grid-cols-1 gap-5 w-full auto-rows-fr ${large ? "lg:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4"}`}>
        {arraies.map((array, i)=>(
            <motion.div key={i} id={array.link} className={styles.content}
                variants={slideInFromBottom}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.15, ease: "easeOut" }}
            >
                <a href={array.url}>
                <Card
                className={large ? "h-full overflow-hidden" : "max-w-sm overflow-hidden"}
                renderImage={() => 
                  <img src={array.img} 
                       className={`w-full shrink-0 object-cover ${large ? "h-[220px] sm:h-[300px]" : "h-[200px]"}`} 
                       alt="image 1" />}
                >
                <h5 className={`text-2xl font-bold tracking-tight text-gray-900 dark:text-white ${large ? "" : "h-[50px]"}`}>
                    {array.title}
                </h5>
                <p className={`font-normal text-gray-700 dark:text-gray-400 ${large ? "" : "h-[90px]"}`}>
                    {array.body}
                </p>
                </Card>
                </a>
            </motion.div>
        ))}
    </div>
  );
}