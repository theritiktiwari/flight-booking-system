import React, { useEffect } from 'react';
import Navbar from '@/Components/admin/Navbar';
import Link from 'next/link';

export default function Index({ response, siteName, router, auth, logout }) {

    useEffect(() => {
        if ((auth.user && auth.user.role !== "admin") || !auth.user)
            router.push("/auth/login");
    }, [router, auth]);

    return (
        <>
            <Navbar siteName={siteName} logout={logout} />
            <section className='uk-container'>
                <div class="uk-flex uk-flex-center uk-flex-middle uk-margin-top">
                    <Link href='/admin/bookings' style={{ textDecoration: "none", height: "15rem" }}>
                        <div class="uk-card uk-card-default uk-card-hover uk-card-body uk-margin-left uk-margin-right">
                            <h3 class="uk-card-title uk-text-center">{response.bookings || 0}</h3>
                            <p className='uk-text-center uk-text-uppercase'>Bookings</p>
                        </div>
                    </Link>
                    <Link href='/admin/queries' style={{ textDecoration: "none", height: "15rem" }}>
                        <div class="uk-card uk-card-default uk-card-hover uk-card-body uk-margin-left uk-margin-right">
                            <h3 class="uk-card-title uk-text-center">{response.queries || 0}</h3>
                            <p className='uk-text-center uk-text-uppercase'>Queries</p>
                        </div>
                    </Link>
                    <Link href='/admin/users' style={{ textDecoration: "none", height: "15rem" }}>
                        <div class="uk-card uk-card-default uk-card-hover uk-card-body uk-margin-left uk-margin-right">
                            <h3 class="uk-card-title uk-text-center">{response.users || 0}</h3>
                            <p className='uk-text-center uk-text-uppercase'>Users</p>
                        </div>
                    </Link>
                </div>
            </section>
        </>
    );
}


export async function getServerSideProps(context) {
    // get he token from the cookie name aviation-user
    const token = context.req.cookies["aviation-user"];

    let req = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/users`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "auth-token": token,
        }
    });
    const user = await req.json();
    req = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/contact`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "auth-token": token,
        }
    });
    const query = await req.json();

    return {
        props: {
            response: {
                users: user.data.length,
                queries: query.data.length,
                token
            },
        },
    };
}
