'use client';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  ListItemIcon
} from '@mui/material';

import {
  Menu as MenuIcon,
  Logout,
  Person,
  Settings
} from '@mui/icons-material';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Navbar({ onMenuClick }) {
  const { logout, user } = useAuth();
  const router = useRouter();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => setAnchorEl(null);

  return (
    <AppBar
      position="fixed"
      elevation={6}
      sx={{
        backdropFilter: "blur(10px)",
        background: "linear-gradient(90deg, #5A63F5 0%, #7B4DE5 100%)",
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar sx={{ px: 3 }}>
        
        {/* Sidebar Menu Button */}
        <IconButton
          color="inherit"
          edge="start"
          onClick={onMenuClick}
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>

        {/* Title */}
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700, letterSpacing: 0.5 }}>
          Admin Dashboard
        </Typography>

        {/* User Email (hidden on small screens) */}
        <Typography
          variant="body2"
          sx={{
            display: { xs: 'none', sm: 'block' },
            mr: 1,
            opacity: 0.9
          }}
        >
          {user?.email}
        </Typography>

        {/* Avatar Button */}
        <IconButton onClick={handleMenuOpen}>
          <Avatar
            sx={{
              width: 36,
              height: 36,
              bgcolor: "rgba(255,255,255,0.3)",
              color: "#fff",
              fontWeight: 600,
              fontSize: "1rem"
            }}
          >
            {user?.email?.[0]?.toUpperCase()}
          </Avatar>
        </IconButton>

        {/* Dropdown Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          PaperProps={{
            elevation: 12,
            sx: {
              mt: 1.5,
              minWidth: 200,
              borderRadius: 3,
              overflow: "hidden",
            }
          }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        >

          <MenuItem disabled sx={{ opacity: 0.7 }}>
            <ListItemIcon><Person fontSize="small" /></ListItemIcon>
            Profile
          </MenuItem>

          <MenuItem disabled sx={{ opacity: 0.7 }}>
            <ListItemIcon><Settings fontSize="small" /></ListItemIcon>
            Settings
          </MenuItem>

          <Divider />

          <MenuItem
            onClick={handleLogout}
            sx={{
              color: "#d32f2f",
              fontWeight: 600,
              "&:hover": {
                bgcolor: "rgba(211, 47, 47, 0.1)",
              }
            }}
          >
            <ListItemIcon>
              <Logout fontSize="small" sx={{ color: "#d32f2f" }} />
            </ListItemIcon>
            Logout
          </MenuItem>

        </Menu>
      </Toolbar>
    </AppBar>
  );
}
