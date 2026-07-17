import Image from "next/image";
import styles from "../css/success.module.css";


export default function Success({ data }){

    return(
        <section className={styles.successSection}>
            <div className={styles.successContainer}> 
                <div className={styles.successIntro}>
                    <div className={styles.successTitle}>
                        {data.success_heading}
                    </div>
                    <div className={styles.successCTA}>
                        <span>View all Case Studies</span>

                        <div className={styles.ctaArrow}>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="22"
                                height="22"
                                viewBox="0 0 22 22"
                                fill="none"
                            >
                                <g clipPath="url(#ctaClip)">
                                    <path
                                        d="M14.8185 6.3946L4.9502 16.2629"
                                        stroke="white"
                                        strokeWidth="1.10178"
                                        strokeMiterlimit="10"
                                    />
                                    <path
                                        d="M15.431 15.1334V7.01016L14.2052 5.78441L6.08203 5.78441"
                                        stroke="white"
                                        strokeWidth="1.10178"
                                        strokeMiterlimit="10"
                                    />
                                </g>
                                <defs>
                                    <clipPath id="ctaClip">
                                        <rect
                                            width="16"
                                            height="14"
                                            fill="white"
                                            transform="translate(0 11.3137) rotate(-45)"
                                        />
                                    </clipPath>
                                </defs>
                            </svg>
                        </div>
                    </div>
                </div>
                <div className={styles.successCases}>
                {data.case_studies?.map((caseStudy, index) => (
                    <div
                    key={index}
                    className={styles.successCase}
                    >
                    <div className={styles.imageWrapper}>
                        <Image
                        src={
                          caseStudy.image?.url ||
                          (index === 0
                            ? "/succcess_1.png"
                            : `/success_${index + 1}.png`)
                        }
                        alt={caseStudy.image?.alt || caseStudy.client_name}
                        fill
                        priority={index === 0}
                        quality={100}
                        className={styles.caseImage}
                        />
                    </div>


                    <div className={styles.caseContent}>
                        <div className={styles.caseHeader}>
                        <span className={styles.caseTag}>{caseStudy.client_name}</span>

                        <button className={styles.caseArrow}>
                            <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="22"
                            height="22"
                            viewBox="0 0 22 22"
                            fill="none"
                            >
                            <g clipPath="url(#clip0)">
                                <path
                                d="M14.8185 6.3946L4.9502 16.2629"
                                stroke="white"
                                strokeWidth="1.10178"
                                strokeMiterlimit="10"
                                />
                                <path
                                d="M15.431 15.1334V7.01016L14.2052 5.78441L6.08203 5.78441"
                                stroke="white"
                                strokeWidth="1.10178"
                                strokeMiterlimit="10"
                                />
                            </g>
                            <defs>
                                <clipPath id="clip0">
                                <rect
                                    width="16"
                                    height="14"
                                    fill="white"
                                    transform="translate(0 11.3137) rotate(-45)"
                                />
                                </clipPath>
                            </defs>
                            </svg>
                        </button>
                        </div>

                        <p className={styles.caseTitle}>{caseStudy.description}</p>
                    </div>
                    </div>
                ))}
                </div>
            </div>
        </section>
    )

}
