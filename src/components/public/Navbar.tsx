"use client";
import { useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const pages = [
  { title: "Home", to: "/" },
  { title: "About Us", to: "/about" },
  { title: "Products", to: "/products" },
  { title: "Brands", to: "/brands" },
  { title: "Teams", to: "/teams" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const pathname = usePathname();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center", p: 2 }}>
      <Typography variant="h6" className="text-primary mb-4">
        Menu
      </Typography>
      <List>
        {pages.map((page) => (
          <Link key={page.title} href={page.to}>
            <ListItem disablePadding>
              <ListItemButton sx={{ textAlign: "center" }}>
                <ListItemText
                  primary={page.title}
                  className={
                    pathname === page.to
                      ? "text-primary font-bold"
                      : "text-black"
                  }
                />
              </ListItemButton>
            </ListItem>
          </Link>
        ))}
      </List>
      <Box className="flex flex-col gap-2 mt-4">
        <Button className="border border-primary text-primary w-full">
          Covid-19 Products
        </Button>
        <Button variant="contained" className="bg-primary text-white w-full">
          Contact Us
        </Button>
      </Box>
    </Box>
  );

  return (
    <AppBar className="bg-white shadow-sm" position="static">
      <Container maxWidth="xl">
        <Toolbar className="flex items-center justify-between" disableGutters>
          <Box className="flex gap-2 items-center">
            <Image
              src="/logo.webp"
              height={35}
              width={35}
              alt="Shree shyam traders logo"
            />
            <Box className="flex-col">
              <Typography className="text-primary text-sm md:text-base  font-bold leading-tight">
                Jai Shree Shyam Trading Concern
              </Typography>
              <Typography className="text-black text-[10px] md:text-xs">
                Teku, Behind Ambe Complex
              </Typography>
            </Box>
          </Box>

          <Box className="hidden lg:flex items-center  gap-3 xl:gap-7">
            <Box className="flex gap-3 xl:gap-7">
              {pages.map((page) => (
                <Link key={page.title} href={page.to}>
                  <Button>
                    <span
                      className={`relative font-roboto after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-primary after:transition-all after:duration-300
                                ${
                                  pathname === page.to
                                    ? "text-primary after:w-1/2"
                                    : "text-black after:w-0 hover:after:w-1/2"
                                }
                                `}
                    >
                      {page.title}
                    </span>
                  </Button>
                </Link>
              ))}
            </Box>

            <Button className="border border-primary text-primary  hover:bg-blue-50">
              Covid-19 Products
            </Button>
            <Button
              variant="contained"
              className="bg-primary text-white  hover:bg-primary-dark"
            >
              Contact Us
            </Button>
          </Box>

          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            className="lg:hidden text-black"
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }} // Better open performance on mobile.
        sx={{
          display: { xs: "block", lg: "none" },
          "& .MuiDrawer-paper": { boxSizing: "border-box", width: 250 },
        }}
      >
        {drawer}
      </Drawer>
    </AppBar>
  );
}
