import React from "react";
// import "./BoardingPass.css";
// import qrSVG from "./qrSVG.svg";
// import airplaneSVG from "./airplane.svg";
const BoardingPass = () => {
  return (
    <>
      <div class="boarding_pass">
        <header>
          <div class="flight">
            <small>flight</small>
            <strong>PY 2901</strong>
          </div>
        </header>
        <section class="cities">
          <div class="city">
            <small>Chennai</small>

            <strong>MAA</strong>
          </div>
          <div class="city">
            <small>Varanasi</small>

            <strong>VNS</strong>
          </div>
          <svg class="airplane"></svg>
        </section>
        <section class="infos">
          <div class="places">
            <div class="box">
              <small>Terminal</small>
              <strong>
                <em>2</em>
              </strong>
            </div>
            <div class="box">
              <small>Gate</small>
              <strong>
                <em>A2</em>
              </strong>
            </div>
            <div class="box">
              <small>Seat</small>
              <strong>4A</strong>
            </div>
            <div class="box">
              <small>Class</small>
              <strong>E</strong>
            </div>
          </div>
          <div class="times">
            <div class="box">
              <small>Boarding</small>
              <strong>11:05</strong>
            </div>
            <div class="box">
              <small>Departure</small>
              <strong>11:35</strong>
            </div>
            <div class="box">
              <small>Duration</small>
              <strong>2:15</strong>
            </div>
            <div class="box">
              <small>Arrival</small>
              <strong>13:50</strong>
            </div>
          </div>
        </section>
        <section class="strap">
          <div class="box">
            <div class="passenger">
              <small>passenger</small>
              <strong>PREYASH YADAV</strong>
            </div>
            <div class="date">
              <small>Date</small>
              <strong>Wed, 6 May 2023</strong>
            </div>
          </div>
          <svg class="qrcode">{/* <use xLink:href="#qrcode"></use> */}</svg>
        </section>
      </div>
    </>
  );
};

export default BoardingPass;
