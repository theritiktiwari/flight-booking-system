import React, { useEffect, useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuIcon from '@mui/icons-material/Menu';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Link from 'next/link';

const drawerWidth = 240;
const navItems = ['Users', 'Bookings', 'Queries'];

export default function Nav({ siteName }) {
    const [mobileOpen, setMobileOpen] = React.useState(false);
    const [container, setContainer] = useState();
    useEffect(() => {
        window !== undefined ? setContainer(window.document.body) : setContainer(undefined);
    }, []);

    const handleDrawerToggle = () => {
        setMobileOpen((prevState) => !prevState);
    };

    const drawer = (
        <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center' }}>
            <Typography variant="h6" sx={{ my: 2 }}>
                {`${siteName} - Admin`}
            </Typography>
            <Divider />
            <List>
                <ListItem key={"home"} disablePadding>
                    <Link href={`/admin}`} className="link">
                        <ListItemButton sx={{ textAlign: 'center' }}>
                            <ListItemText primary={"Home"} />
                        </ListItemButton>
                    </Link>
                </ListItem>
                {navItems.map((item) => (
                    <ListItem key={item} disablePadding>
                        <Link href={`/admin/${item.toLowerCase()}`} className="link">
                            <ListItemButton sx={{ textAlign: 'center' }}>
                                <ListItemText primary={item} />
                            </ListItemButton>
                        </Link>
                    </ListItem>
                ))}
                <ListItem key={"main"} disablePadding>
                    <Link href={`/`} className="link">
                        <ListItemButton sx={{ textAlign: 'center' }}>
                            <ListItemText primary="User View" />
                        </ListItemButton>
                    </Link>
                </ListItem>
                <ListItem key={"logout"} disablePadding>
                    <Link href={`/admin`} className="link">
                        <ListItemButton sx={{ textAlign: 'center', color: "#DD4139", fontWeight: "bold" }}>
                            <ListItemText primary="Logout" />
                        </ListItemButton>
                    </Link>
                </ListItem>
            </List>
        </Box>
    );

    return (
        <Box sx={{ display: 'flex' }}>
            <CssBaseline />
            <AppBar component="nav">
                <Toolbar>
                    <IconButton
                        color="inherit"
                        aria-label="open drawer"
                        edge="start"
                        onClick={handleDrawerToggle}
                        sx={{ mr: 2, display: { sm: 'none' } }}
                    >
                        <MenuIcon />
                    </IconButton>
                    <Typography
                        variant="h6"
                        component="div"
                        sx={{ flexGrow: 1, display: { xs: 'none', sm: 'block' } }}
                    >
                        {`${siteName} - Admin`}
                    </Typography>
                    <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                        <Link href={`/admin`} className="link">
                            <Button sx={{ color: '#fff' }}>
                                {"Home"}
                            </Button>
                        </Link>
                        {navItems.map((item) => (
                            <Link key={item} href={`/admin/${item.toLowerCase()}`} className="link">
                                <Button sx={{ color: '#fff' }}>
                                    {item}
                                </Button>
                            </Link>
                        ))}
                        <Link href={`/`} className="link">
                            <Button sx={{ color: '#fff' }}>
                                User View
                            </Button>
                        </Link>
                        <Link href={`/admin`} className="link">
                            <Button sx={{ color: '#fff', backgroundColor: '#dd4139 !important', marginLeft: "10px" }}>
                                Logout
                            </Button>
                        </Link>
                    </Box>
                </Toolbar>
            </AppBar>
            <Box component="nav">
                <Drawer
                    container={container}
                    variant="temporary"
                    open={mobileOpen}
                    onClose={handleDrawerToggle}
                    ModalProps={{
                        keepMounted: true, // Better open performance on mobile.
                    }}
                    sx={{
                        display: { xs: 'block', sm: 'none' },
                        '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
                    }}
                >
                    {drawer}
                </Drawer>
            </Box>
        </Box>
    );
}