import styles from "../css/commitment.module.css";

export default function Commitment({ data }){

    const metrics = [
      {
        id: 1,
        number: data.stat_1_number,
        des: data.stat_1_text,
      },
      {
        id: 2,
        number: data.stat_2_number,
        des: data.stat_2_text,
      },
      {
        id: 3,
        number: data.stat_3_number,
        des: data.stat_3_text,
      },
    ];

    return(
        <section className={styles.commitmentSection}>
            <div className={styles.commitmentContainer}>
                <div className={styles.commitmentMetrics}>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 1240 220"
                        fill="none"
                        preserveAspectRatio="none"
                        >
                        <path
                            d="M0 0H1240V220H0V0Z"
                            fill="#FF004F"
                        />
                    </svg>

                    <div className={styles.metricsContent}>
                        {metrics.map((item) => (
                            <div key={item.id} className={styles.metricItem}>
                                <h2>{item.number}</h2>
                                <p>{item.des}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={styles.content}>
                    <div className={styles.contentText}>
                        {data.commitment_title}
                    </div>

                    <div className={styles.contentDescription}>
                        <span>
                            {data.commitment_description}
                        </span>

                        <button className={styles.button}>
                            {data.button_text || "About us"}
                            <span>→</span>
                        </button>
                    </div>


                </div>
            </div>
        </section>
    
    )
}