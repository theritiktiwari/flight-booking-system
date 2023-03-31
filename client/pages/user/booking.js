import React from 'react';
import Head from "next/head";

const Booking = ({ siteName, response }) => {

    return (
        <>
            <Head>
                <title>{`Bookings | ${siteName}`}</title>
            </Head>

            {response.type == "success" && <div className="container">
                {response.data.length !== 0 ? <table>
                    <tr>
                        <th>S.No.</th>
                        <th>Flight Number</th>
                    </tr>
                    {response.data.map((booking, index) => { 
                        return (
                            <tr>
                                <td>{index + 1}</td>
                                <td>{booking.flight_number}</td>
                            </tr>
                        )
                    })}
                </table> : <div className="text-center"><h3>No Bookings Found</h3></div>}

            </div>}

        </>
    )
}

export default Booking;

export async function getServerSideProps(context) {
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

    // if (res.type === "success") {
    //     if (res.data.length !== 0) {
    //         res = (res.data.find(booking => booking.order_id === slug.id) && { found: true }) || { found: false };
    //     } else {
    //         res['found'] = false;
    //     }
    // }

    return {
        props: {
            response: res
        },
    };
}