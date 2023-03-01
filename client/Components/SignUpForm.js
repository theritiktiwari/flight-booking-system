import React from "react";
import styles from "@/styles/SignUpForm.module.scss";
const SignUpForm = () => {
  return (
    <div className={styles.form_wrap}>
      <div className={styles.form}>
        <p>Register</p>
        <form className={styles.login}>
          <input
            className={styles.input}
            type="text"
            placeholder="Email"
            required
            pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$"
          />
          <input
            className={styles.input}
            type="password"
            placeholder="Password"
            required
          />

          <input
            className={styles.input}
            type="password"
            placeholder="Confirm Password"
            required
          />
          <button className={styles.button}>Register</button>
        </form>
      </div>
    </div>
  );
};

export default SignUpForm;
