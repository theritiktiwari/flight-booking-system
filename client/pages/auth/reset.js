import React, { useState, useEffect } from 'react'
import Head from 'next/head';
import Link from 'next/link';
import { FaCaretLeft } from 'react-icons/fa';

const Reset = ({ siteName, tst, router }) => {
    const [email, setEmail] = useState();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (document.cookie.includes("aviation-user") && document.cookie.split("aviation-user=")[1].split(";")[0].length > 0)
            router.push("/");
    }, [router]);

    const handleChange = (e) => {
        if (e.target.name === "email")
            setEmail(e.target.value);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        if (email) {
            const data = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/reset`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    url: `${process.env.NEXT_PUBLIC_WEBSITE_URL}/auth/resetpassword`
                })
            });
            const res = await data.json();
            if (res.type === "success") {
                tst(res.message, "success");
                setEmail("");
            } else {
                tst(res.message, "error");
            }
        } else {
            tst("Please fill all the fields", "error");
        }
        setLoading(false);
    }

    return (
        <>
            <Head>
                <title>{`Reset Password | ${siteName}`}</title>
            </Head>

            <div className="back-to-home">
                <Link href={"/"} legacyBehavior><a><FaCaretLeft /> HOME</a></Link>
            </div>

            <section className='d-flex justify-content-center align-items-center mt-4 pt-4'>
                <form className='form container form-container glass-effect' onSubmit={handleSubmit} method="POST">
                    <h2 className='fw-bold mb-4 radiantText text-center fs-1 text-uppercase'>Reset your Password</h2>
                    <div className="mb-3">
                        {/* <label htmlFor="email" className="form-label">Email address</label> */}
                        <input type="email" className="form-control" value={email} onChange={handleChange} placeholder='dummy@email.com' id="email" name='email' aria-describedby="emailHelp" style={{ textTransform: "lowercase" }} />
                    </div>
                    <button type="submit" disabled={loading && true} className="btn radiantButton mt-2 w-100">{loading ? "Processing..." : "Reset Now"}</button>
                    <div className="d-flex justify-content-end align-items-center mt-3">
                        <Link href={"/auth/login"} legacyBehavior><a className='text-secondary'>Back to Login ?</a></Link>
                    </div>
                </form>
            </section>
        </>
    )
}

export default Reset