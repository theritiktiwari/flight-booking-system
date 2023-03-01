import React from "react";
import Head from "next/head";
import Link from "next/link";
import { FaCaretLeft } from "react-icons/fa";
import styles from "@/styles/Slug.module.scss";
const Slug = ({ router, siteName, response }) => {
  // console.log(response);
  const flights =
    response &&
    response.data.flight.filter((flight) => flight.FLSFlightType === "NonStop");
  console.log(flights);

  return (
    <div className={styles.flight_section_wrap}>
      <Head>
        <title>{`Flights | ${siteName}`}</title>
      </Head>

      <div className="back-to-home">
        <Link href={"/search"} legacyBehavior>
          <a>
            <FaCaretLeft /> BACK
          </a>
        </Link>
      </div>
      <section className={styles.flight_section}>
        {flights.map((flight) => (
          <div
            className={styles.flight_card}
            key={flight.FlightLegDetails.FLSUUID}
          >
            {/* <p>{flight.FlightLegDetails.MarketingAirline.Code}</p> */}
            <div className={styles.container}>
              <div className={styles.trip_card}>
                <div className={styles.trip_title}>
                  <div className={styles.title}>
                    Trip to {flight.FLSArrivalCode}
                  </div>
                  <div className={styles.pnr}>
                    {flight.FlightLegDetails.MarketingAirline.Code}
                    {flight.FlightLegDetails.FlightNumber}
                  </div>
                </div>
                <div className={styles.source_destination}>
                  <div className={styles.city_to_city}>
                    <span className={styles.full_name}>
                      {flight.FLSDepartureName}
                    </span>
                    <div className={styles.plane_line}>
                      <i className="far fa-xs fa-dot-circle"></i>
                      <div className={styles.line}></div>
                      <i className="plane fas fa-lg fa-plane"></i>
                      <span className={styles.flight_duration}>
                        {flight.TotalFlightTime}
                      </span>
                      <div className={styles.line}></div>
                      <i className="far fa-xs fa-dot-circle"></i>
                    </div>
                    <span className={styles.full_name}>
                      {flight.FLSArrivalName}
                    </span>
                  </div>
                  <div className={styles.takeoff_land_time}>
                    <div className={styles.date_time}>
                      <div className={styles.date}>
                        {flight.FLSDepartureDateTime}
                      </div>
                      {/* <div className={styles.separator}>|</div>
                      <div className={styles.time}>08:30 pm</div> */}
                    </div>
                    <div className={styles.date_time}>
                      <div className={styles.date}>
                        {flight.FLSArrivalDateTime}
                      </div>
                      {/* <div className={styles.separator}>|</div>
                      <div className={styles.time}>08:30 pm</div> */}
                    </div>
                  </div>
                  <div className={styles.flight_duration}>
                    Flight time: {flight.TotalFlightTime}
                  </div>
                  {/* <div className={styles.trip_controls}>
                    <div className={styles.button}>
                      <span>check in</span>
                    </div>
                    <div className={styles.button}>
                      <span>boarding passes</span>
                    </div>
                    <div className={styles.button}>
                      <span>upgrades</span>
                    </div>
                  </div> */}
                  {/* <div className="expand-collapse">
                    <div className="expand-collapse-line"></div>
                    <div className="expand-collapse-control">
                      <span className="expand-collapse-text">Flight Details</span>
                      <i className="fas fa-lg fa-angle-down"></i>
                    </div>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Slug;

export async function getServerSideProps(context) {
  const { slug } = context.query;
  const [from, to, date] = slug.split("-");

  const req = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/flight`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      date,
    }),
  });
  const res = await req.json();

  return {
    props: {
      response: res,
    },
  };
}
