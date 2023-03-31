import React, { useEffect } from 'react'
import Head from "next/head";
import Link from "next/link";

const List = ({ siteName, router, auth }) => {
    useEffect(() => {
        if (!auth.user)
            router.push('/auth/login');
    }, [router])

    return (
        <>
            <Head>
                <title>{`List | ${siteName}`}</title>
            </Head>

            <ul>
                <li><Link legacyBehavior href="/user"><a>Profile</a></Link></li>
                <li><Link legacyBehavior href="/user/booking"><a>Booking</a></Link></li>
            </ul>
        </>
    )
}

export default List