import Image from "next/image"
import styles from "../css/Banner.module.css";

export default function Banner({ data }) {
    return(
        <section className={styles.homepage}>
            <div className={styles.bannerContainer}>
                <div className={styles.bannerContent}>
                    <h1 className={styles.bannerTitle}>
                        {data.hero_heading}  
                    </h1>
                    <span className={styles.bannerText}>
                        {data.hero_description}
                    </span>
                </div>
                    <Image 
                        src={data.hero_background_image?.url || "/Rectangle 430.png"}
                        alt={data.hero_background_image?.alt || "Hero banner"}
                        fill
                        className={styles.bannerImage}
                    />
            </div>

        </section>
    )
}