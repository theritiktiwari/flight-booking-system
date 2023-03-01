import React from 'react'
import Head from 'next/head';
import Link from 'next/link';
import { FaCaretLeft } from 'react-icons/fa';

const Slug = ({ router, siteName, response }) => {
    const flights = response.data.flight.filter(flight => flight.FLSFlightType === "NonStop");
    console.log(flights);

    return (
        <>
            <Head>
                <title>{`Flights | ${siteName}`}</title>
            </Head>

            <div className="back-to-home">
                <Link href={"/search"} legacyBehavior><a><FaCaretLeft /> BACK</a></Link>
            </div>

            <section>
{flights}
            </section>

        </>
    )
}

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
            date
        })
    });
    const res = await req.json();

    return {
        props: {
            response: res
        }
    }
}