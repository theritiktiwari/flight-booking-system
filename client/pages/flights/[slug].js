import React, { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import { FaCaretLeft } from "react-icons/fa";
import styles from "@/styles/Slug.module.scss";
const Slug = ({ siteName, response, router }) => {

  // const [d, setD] = useState();
  // useEffect(() => {
  // const sendData = async (d) => {
  //   d.flight = d.flight.filter((flight) => flight.FLSFlightType === "NonStop");
  //   console.log({ d });
  //   const req = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/pushFlight`, {
  //     method: "POST",
  //     headers: {
  //       "Content-Type": "application/json",
  //     },
  //     body: JSON.stringify({ flight: d.flight, main: d.main })
  //   });
  //   const res = await req.json();
  //   console.log(res.message);
  // }
  // let data = localStorage.getItem("flights");
  // if (data) {
  //   setD(JSON.parse(data));
  // d && sendData(d.data);
  // }
  // }, [router]);
  // response = d && d;

  const flights = response && response.flight.filter((flight) => flight.FLSFlightType === "NonStop");

  console.log({ flights });

  const findTime = (data) => {
    let date = data.split("T")[0].split("-");
    date = `${date[2]}-${date[1]}-${date[0]}`;

    const time = data.split("T")[1].split(":");
    let hours = time[0];
    let ampm = hours >= 12 ? "PM" : "AM";
    hours = hours > 12 ? "0" + (hours - 12) : hours;
    let minutes = time[1];

    return `${date} | ${hours}:${minutes} ${ampm}`;
  }

  const makeTime = (time) => {
    let hours = time.split("H")[0].split("T")[1];
    hours = hours.length === 1 ? "0" + hours : hours;
    hours = parseInt(hours) > 1 ? hours + " hrs" : hours + " hr";
    let minutes = time.split("H")[1].split("M")[0];
    minutes = parseInt(minutes) > 1 ? minutes + " mins" : minutes + " min";
    return `${hours} ${minutes}`;
  }

  const convertMileToKM = (miles) => {
    let km = miles * 1.60934;
    km = km.toFixed(0);
    return `${km} KM`;
  }

  const setPrice = (time, km) => {
    let price = 0;
    let hours = time.split(" ")[0].split("h")[0];
    let minutes = time.split(" ")[2].split("m")[0];
    let totalMinutes = parseInt(hours) * 60 + parseInt(minutes);
    let kmPrice = parseInt(km) * 0.5;
    // approx price is 5000
    price = totalMinutes * 30 + kmPrice + Math.random(30) * 1000;
    return `${price.toFixed(0)} INR`;
  }

  const bookFlight = async (e) => {
    alert("Flight Booked");
  }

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
        {flights && flights.map((flight) => (
          <div
            className={styles.flight_card}
            key={flight.FlightLegDetails.FLSUUID}
          >
            <div className={styles.container}>
              <div className={styles.trip_card}>
                <div className={styles.trip_title}>
                  <div className={styles.title}>
                    {flight.FLSDepartureCode} to {flight.FLSArrivalCode} ({flight.FlightLegDetails.MarketingAirline.Code}-{flight.FlightLegDetails.FlightNumber})
                  </div>
                  <div className={styles.pnr}>
                    {setPrice(makeTime(flight.TotalFlightTime), convertMileToKM(flight.TotalMiles))}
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
                        {makeTime(flight.TotalFlightTime)}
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
                        {findTime(flight.FLSDepartureDateTime)}
                      </div>
                    </div>
                    <div className={`${styles.date_time}`}>
                      <div className={`${styles.date} ${styles.primary_color}`}>
                        {convertMileToKM(flight.TotalMiles)}
                      </div>
                    </div>
                    <div className={styles.date_time}>
                      <div className={styles.date}>
                        {findTime(flight.FLSArrivalDateTime)}
                      </div>
                    </div>
                  </div>

                  <div className={styles.trip_controls}>
                    <div className={styles.button}>
                      <span onClick={bookFlight}>Book Flight</span>
                    </div>
                  </div>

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

  const cookies = context.req.headers.cookie;
  const cookie = cookies && cookies.split(';').map(cookie => cookie.split('=')).reduce((acc, [key, value]) => ({ ...acc, [key.trim()]: decodeURIComponent(value) }), {});
  const token = cookie && cookie['aviation-user'];

  if (!token)
    return {
      redirect: {
        destination: '/auth/login',
        permanent: false,
      },
    }

  // const req = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/flight`, {
  const req = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/flight/getFlight`, {
    // method: "POST",
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    // body: JSON.stringify({
    //   from,
    //   to,
    //   date,
    // }),
  });
  let res = await req.json();
  res = res.data[0].flight_data;

  return {
    props: {
      response: res,
    },
  };
}
