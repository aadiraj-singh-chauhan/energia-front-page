import Image from "next/image";
import styles from "../css/offerings.module.css";

export default function Offering({ data }){
    return(
        <section className={styles.offeringsSection}>
            <div className={styles.offeringsContainer}>
                <div className={styles.offeringsIntro}>
                <h2 className={styles.offeringsTitle}>
                    {data.offerings_heading}
                </h2>

                <p className={styles.offeringsDescription}>
                    {data.offerings_description}
                </p>
                </div>
                <div className={styles.offeringsGrid}>

                    {data.offerings?.map((item, index) => (
                        <div key={index} className={styles.offeringCard}>
                            <Image
                                src={item.image?.url || "/offering_1.png"}
                                alt={item.image?.alt || item.title}
                                width={600}
                                height={400}
                                className={styles.offeringImage}
                            />

                            <div className={styles.cardBottom}>
                                <h3 className={styles.offeringTitle}>{item.title}</h3>
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="2" viewBox="0 0 14 2" fill="none">
                                    <path d="M13.9559 0.75H0" stroke="#141414" stroke-width="1.5" stroke-miterlimit="10"/>
                                </svg>
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="8 0 15 14" fill="none">
                                    <g clip-path="url(#clip0_451_53790)">
                                        <path d="M8.21094 13.612L13.9549 7.86807V6.13459L8.21094 0.390625" stroke="#141414" stroke-width="1.5" stroke-miterlimit="10"/>
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_451_53790">
                                        <rect width="14.5068" height="14" fill="white"/>
                                        </clipPath>
                                    </defs>
                                </svg>
                            </div>
                        </div>
                    ))}

                </div>

            </div>
        </section>
    )
}