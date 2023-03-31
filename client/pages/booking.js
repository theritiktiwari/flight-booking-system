import React from 'react';
import Link from 'next/link';
import Head from 'next/head';
import { FaCaretLeft } from "react-icons/fa";

const Booking = ({ response, siteName }) => {
    return (
        <>
            <Head>
                <title>{`Booking | ${siteName}`}</title>
            </Head>
            <div className="back-to-home">
                <Link href={"/"} legacyBehavior>
                    <a>
                        <FaCaretLeft /> BACK
                    </a>
                </Link>
            </div>
            <h1>Booking Status</h1>
            <p>{response.found ? "Successfull" : "Failed"}</p>
        </>
    )
}

export default Booking

export async function getServerSideProps(context) {
    const slug = context.query;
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

    const req = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/booking/all`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "auth-token": token
        }
    });

    let res = await req.json();

    if (res.type === "success") {
        if (res.data.length !== 0) {
            res = (res.data.find(booking => booking.order_id === slug.id) && { found: true }) || { found: false };
        } else {
            res['found'] = false;
        }
    }

    return {
        props: {
            response: res
        },
    }
}