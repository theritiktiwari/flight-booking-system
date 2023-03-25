import React, { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import { FaCaretLeft } from "react-icons/fa";
import styles from "@/styles/Search.module.scss";
const Search = ({ siteName, router, auth }) => {

  useEffect(() => {
    if (!auth.user) {
      router.push("/auth/login");
    }
  }, [router, auth]);

  const [loading, setLoading] = useState(false);

  const checkFlight = (e) => {
    e.preventDefault();
    setLoading(true);
    const from = e.target.from.value;
    const to = e.target.to.value;
    let date = e.target.date.value;
    date = e.target.date.value.replace(/-/g, "");

    router.push(`/flights/${from}-${to}-${date}`);

    setLoading(false);
  };

  return (
    <>
      <Head>
        <title>{`Search | ${siteName}`}</title>
      </Head>

      <div className="back-to-home">
        <Link href={"/"} legacyBehavior>
          <a>
            <FaCaretLeft /> Home
          </a>
        </Link>
      </div>

      <section className={styles.form_wrap}>
        <form method="POST" onSubmit={checkFlight} className={styles.form}>
          <input
            className={styles.input}
            type="text"
            name="from"
            id="from"
            placeholder="Origin"
          />
          <input
            className={styles.input}
            type="text"
            name="to"
            id="to"
            placeholder="Destination"
          />
          <input className={styles.input} type="date" name="date" id="date" />
          <fieldset className="style-center layout-col-12 wow fadeIn">
            <button
              type="submit"
              className={`${styles.button} ${loading && "btn-disabled"}`}
            >
              {loading ? "Processing..." : "Submit"}
            </button>
          </fieldset>
        </form>
      </section>
    </>
  );
};

export default Search;
