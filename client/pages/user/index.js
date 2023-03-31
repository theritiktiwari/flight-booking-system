import React from 'react'
import Head from "next/head";

const Index = ({ siteName, response }) => {
    return (
        <>
            <Head>
                <title>{`Profile | ${siteName}`}</title>
            </Head>

            {response.type == "success" && <form>
                <div className="form-group">
                    <input type="text" name="name" id="name" value={response.data.name} />
                </div>
                <div className="form-group">
                    <input type="email" name="email" id="email" value={response.data.email} />
                </div>
            </form>}
        </>
    )
}

export default Index;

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

    const req = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/getuser`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "auth-token": token
        }
    });
    const res = await req.json();

    return {
        props: {
            response: res
        },
    };
}