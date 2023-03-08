export async function getServerSideProps(context) {
    const token = context.req.cookies["aviation-user"];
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
            res,
            token
        },
    }
}

import React from 'react'

const GetUser = ({ res, token }) => {
    return (
        <>
        </>
    )
}

export default GetUser