import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

export default function OutlinedCard({ num, data, color }) {
    const card = (
        <React.Fragment>
            <CardContent sx={{ backgroundColor: color, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "50px 0" }}>
                <Typography variant="h3" component="div" sx={{ fontWeight: "bold" }}>
                    {num}
                </Typography>
                <Typography color="text.secondary" sx={{ fontSize: "2rem" }}>
                    {data}
                </Typography>
            </CardContent>
        </React.Fragment>
    );

    return (
        <Box sx={{ minWidth: 275 }}>
            <Card variant="outlined" sx={{ margin: "20px 40px" }}>{card}</Card>
        </Box>
    );
}
