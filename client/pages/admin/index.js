import React, { useEffect } from 'react';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import OutlinedCard from '@/Components/admin/Card';
import Nav from '@/Components/admin/Nav';

export default function Index({ siteName, router, auth }) {

    useEffect(() => {
        if (!auth.user || auth.user.role !== "admin")
            router.push("/auth/login");
    }, [router, auth]);

    return (
        <Box sx={{ display: 'flex' }}>
            <Nav siteName={siteName} />
            <Box component="main" sx={{ p: 3 }}>
                <Toolbar />
                <Box component={"div"} sx={{ display: "flex", flexWrap: "wrap", justifyContent: "space-around", alignItems: "center" }}>
                    <OutlinedCard num={"22+"} data={"Users"} color="pink" />
                    <OutlinedCard num={"50+"} data={"Bookings"} color="yellow" />
                    <OutlinedCard num={"12+"} data={"Queries"} color="skyblue" />
                </Box>
            </Box>
        </Box>
    );
}

