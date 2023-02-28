import React from "react";
import styles from "@/styles/LoginForm.module.scss";

function LoginForm() {
  return (
    <div className={styles.form_wrap}>
      <div className={styles.form}>
        <p>Welcome</p>
        <form className={styles.login}>
          <input
            className={styles.input}
            type="text"
            placeholder="email"
            required
            pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$"
          />
          <input
            className={styles.input}
            type="password"
            placeholder="password"
            required
          />
          <button className={styles.button}>login</button>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
