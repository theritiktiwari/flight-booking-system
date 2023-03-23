import React, { useEffect } from 'react';
import Navbar from '@/Components/admin/Navbar';

export default function Index({ response, siteName, auth, router, logout, tst }) {
    useEffect(() => {
        if ((auth.user && auth.user.role !== "admin") || !auth.user)
            router.push("/auth/login");
    }, [router, auth]);

    const deleteData = async (e) => {
        const id = e.target.id.split("-")[1];
        console.log(response.token);
        if (confirm("Are you sure, you want to delete this user ?")) {
            const req = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/delete/${id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    "auth-token": response.token,
                }
            });
            const res = await req.json();
            tst(res.message, res.type);
            setTimeout(() => {
                router.push("/admin/users");
            }, 1500);
        }
    }

    return (
        <>
            <Navbar siteName={siteName} logout={logout} />
            <div className="uk-section uk-margin-remove-top uk-padding-remove-top events admin-font">
                <div className="uk-container">
                    <h2 className='title uk-text-center uk-text-bolder uk-text-uppercase uk-margin-medium-bottom'>Users</h2>
                    {(response.res.data && response.res.data.length > 0) ? <table className="uk-table uk-table-responsive uk-table-middle uk-table-divider">
                        <thead>
                            <tr>
                                <th>S.No.</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {response.res.data.map((event, index) => {
                                return <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td>{event.name}</td>
                                    <td>{event.email}</td>
                                    <td>{event.role}</td>
                                    <td className={`${event.verified ? "uk-text-success" : "uk-text-danger"} uk-text-bold uk-text-uppercase`}>{event.verified ? "Verified" : "Unverified"}</td>
                                    <td><button type="button" onClick={deleteData} id={`del-${event._id}`} className='uk-button uk-button-danger uk-button-small'>delete</button></td>
                                </tr>
                            })}
                        </tbody>
                    </table> : <p className='uk-text-center uk-text-large uk-margin-auto uk-margin-large-top uk-text-bolder uk-text-danger'>There are no users.</p>}
                </div>
            </div>
        </>
    );
}


export async function getServerSideProps(context) {
    // get he token from the cookie name aviation-user
    const token = context.req.cookies["aviation-user"];

    const req = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/users`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "auth-token": token,
        }
    });
    const res = await req.json();

    return {
        props: {
            response: { res, token },
        },
    };
}
