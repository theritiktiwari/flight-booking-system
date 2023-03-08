import React, { useEffect } from 'react';
import Box from '@mui/material/Box';
import { DataGrid } from '@mui/x-data-grid';
import Nav from '@/Components/admin/Nav';

const columns = [
    { field: 'id', headerName: 'S.No.', width: 90 },
    {
        field: 'name',
        headerName: 'Name',
        width: 200,
    },
    {
        field: 'email',
        headerName: 'Email',
        width: 300,
    },
    {
        field: 'subject',
        headerName: 'Subject',
        width: 150,
    },
    {
        field: 'message',
        headerName: 'Message',
        width: 150,
    },
    {
        field: 'status',
        headerName: 'Status',
        width: 150,
    },
    {
        field: 'action',
        headerName: 'Action',
        width: 100,
    }
];

export default function Index({ response, siteName, auth, router }) {
    useEffect(() => {
        if (auth.user.role !== "admin" || !auth.user)
            router.push("/auth/login");
    }, [router, auth]);

    response.res.data.map((user, index) => {
        user.id = index + 1;
    });
    return (
        <>
            <Nav siteName={siteName} />
            <Box sx={{ width: '100%', height: 500, paddingTop: "100px" }}>
                <DataGrid
                    rows={response.res.data}
                    columns={columns}
                    initialState={{
                        pagination: {
                            paginationModel: {
                                pageSize: 5,
                            },
                        },
                    }}
                    pageSizeOptions={[5]}
                    checkboxSelection
                    disableRowSelectionOnClick
                />
            </Box>
        </>
    );
}


export async function getServerSideProps(context) {
    const token = context.req.cookies["aviation-user"];

    const req = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/contact`, {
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
