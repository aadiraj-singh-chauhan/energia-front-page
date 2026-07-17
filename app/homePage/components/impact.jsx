import styles from "../css/impact.module.css";


export default function Impact({ data }) {

  const values = [
    {
      id: 1,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="35" height="44" viewBox="0 0 35 44" fill="none">
          <path d="M17.3955 16.3023L18.1348 18.5683L18.8741 20.8563H23.6143L21.7008 22.2643L19.7873 23.6723L20.5266 25.9603L21.2659 28.2263L19.3525 26.8183L17.439 25.4103L15.5255 26.8183L13.612 28.2263L14.3513 25.9603L15.0906 23.6723L13.1771 22.2643L11.2636 20.8563H16.0038L16.7432 18.5683L17.4825 16.3023M18.7436 9.57031H16.2213L13.6555 17.5563H5.3492C4.9578 18.7883 4.9578 18.7443 4.56641 19.9983L11.2854 24.9483L8.71955 32.9343C9.76327 33.7043 9.71978 33.6823 10.7635 34.4303L17.4825 29.4803L24.2014 34.4303C25.2451 33.6603 25.2016 33.6823 26.2454 32.9343L23.6795 24.9483L30.3985 19.9983C30.0071 18.7663 30.0071 18.8103 29.6157 17.5563H21.3094L18.7436 9.57031Z" fill="white"/>
          <path d="M17.3953 3.63L31.5291 10.076V22.814C31.5291 30.074 27.028 36.718 20.3091 39.336L17.3953 40.48L14.4816 39.336C7.78442 36.718 3.26163 30.074 3.26163 22.814V10.076L17.3953 3.63ZM17.3953 0L0 7.942V22.814C0 31.504 5.28384 39.292 13.3074 42.416L17.3953 44L21.4833 42.416C29.5069 39.292 34.7907 31.504 34.7907 22.814V7.942L17.3953 0Z" fill="white"/>
        </svg>
      ),
      title: data.impact_stats?.[0]?.title,
      description:
        data.impact_stats?.[0]?.description,
      bgColor: "#00804F",
    },
    {
      id: 2,
      icon:(
        <svg xmlns="http://www.w3.org/2000/svg" width="53" height="45" viewBox="0 0 53 45" fill="none">
          <path d="M27.2571 3.29506L29.064 4.85472V7.07339L27.2571 8.63305H24.6868L22.8799 7.07339V4.85472L24.6868 3.29506H27.2571ZM28.835 0H23.1089L19.0625 3.49276V8.43535L23.1089 11.9281H28.835L32.8814 8.43535V3.49276L28.835 0Z" fill="white"/>
          <path d="M39.0379 12.6094L31.7849 19.2654L22.7759 16.2559L3.00195 41.1226L3.96902 41.8256L24.6591 25.8335L34.2789 29.1066L48.225 15.9923L39.0379 12.6094Z" stroke="white" stroke-width="4.19162" stroke-miterlimit="10"/>
          <path d="M10.229 10.2812L4.07031 17.0032L7.04786 19.0681L11.476 14.2353L17.3802 16.2124L19.5943 13.4225L10.229 10.2812Z" fill="white"/>
          <path d="M22.5723 32.6205L31.1232 35.4762L24.3792 41.6709L27.1531 43.9335L37.8163 34.1801L25.7789 30.1602L22.5723 32.6205Z" fill="white"/>
        </svg>
      ),
      title: data.impact_stats?.[1]?.title,
      description:
        data.impact_stats?.[1]?.description,
      bgColor: "#009F62",
    },
    {
      id: 3,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="63" height="44" viewBox="0 0 63 44" fill="none">
          <path d="M62.2758 8.61786H47.6096L40.946 1.93985H26.1552L16.5957 11.52L20.9239 15.8264H24.3803L27.9612 12.2377H35.2165L55.7679 32.615L51.8444 36.5157H48.7306L37.9878 25.7498" stroke="white" stroke-width="3.87967" stroke-miterlimit="10"/>
          <path d="M0 8.61786H8.59422L15.2578 1.93985H26.1563" stroke="white" stroke-width="3.87967" stroke-miterlimit="10"/>
          <path d="M26.9348 37.9507L23.6341 41.2273H20.5202L9.77748 30.4613H0" stroke="white" stroke-width="3.87967" stroke-miterlimit="10"/>
          <path d="M19.1797 28.9008L29.9225 39.6667H33.0363L36.337 36.3589" stroke="white" stroke-width="3.87967" stroke-miterlimit="10"/>
          <path d="M28.582 27.3109L39.3248 38.0769L42.4386 38.1081L45.7393 34.8003" stroke="white" stroke-width="3.87967" stroke-miterlimit="10"/>
          <path d="M54.0547 30.4613H62.2752" stroke="white" stroke-width="3.87967" stroke-miterlimit="10"/>
        </svg>
      ),
      title: data.impact_stats?.[2]?.title,
      description:
        data.impact_stats?.[2]?.description,
      bgColor: "#00BF76",
    },
    {
      id: 4,
      icon:(
        <svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" viewBox="0 0 45 45" fill="none">
          <path d="M2.1543 11.9467V2.15384H11.9922" stroke="white" stroke-width="4.30769" stroke-miterlimit="10"/>
          <path d="M32.9766 2.15384H42.7694V11.9918" stroke="white" stroke-width="4.30769" stroke-miterlimit="10"/>
          <path d="M42.7706 32.9761V42.7689H32.9326" stroke="white" stroke-width="4.30769" stroke-miterlimit="10"/>
          <path d="M11.9471 42.7691H2.1543V32.9312" stroke="white" stroke-width="4.30769" stroke-miterlimit="10"/>
          <path d="M34.4889 35.7953V27.7851L29.6827 23.0015H15.2417L10.4355 27.7851V35.7953H34.4889Z" stroke="white" stroke-width="4.30769" stroke-miterlimit="10"/>
          <path d="M24.6068 10.2533L25.1032 10.7497V15.1948L24.6068 15.6912H20.3196L19.8232 15.1948V10.7497L20.3196 10.2533H24.6068ZM26.0058 6.86868H18.8981L16.416 9.35073V16.5938L18.8981 19.0759H26.0058L28.4878 16.5938V9.35073L26.0058 6.86868Z" fill="white"/>
        </svg>
      ),
      title: data.impact_stats?.[3]?.title,
      description:
        data.impact_stats?.[3]?.description,
      bgColor: "#00804F",
    },
  ];
  return (
    <section className={styles.impactSection}>
      <div className={styles.impactContainer}>
        <div className={styles.impactIntro}>
          <div className={styles.impactTitle}>
            {data.impact_heading}
          </div>
          <div className={styles.impactDescription}>
            {data.impact_description}
          </div>
        </div>

        <div className={styles.impactGrid}>
          {values.map((item) => (
            <div
              key={item.id}
              className={styles.card}
              style={{ backgroundColor: item.bgColor }}
            >
              <div className={styles.iconContainer}>
                {item.icon}
              </div>

              <h3 className={styles.cardTitle}>
                {item.title}
              </h3>

              <p className={styles.cardDescription}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}