import React from 'react';
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Box,
  useTheme,
  alpha,
} from '@mui/material';
import { AccountCircle, Search, Calculate } from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { AppLogo } from './AppLogo';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    handleClose();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Toolbar sx={{ gap: 2 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            flexGrow: 1,
            textDecoration: 'none',
            color: 'inherit',
          }}
          component={RouterLink}
          to="/"
        >
          <AppLogo size={40} />
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(45deg, #1565C0, #64B5F6)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Orientation Universitaire
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <Button
            color="primary"
            component={RouterLink}
            to="/search"
            startIcon={<Search />}
            sx={{
              px: 2,
              py: 1,
              borderRadius: 2,
              backgroundColor: isActive('/search')
                ? alpha(theme.palette.primary.main, 0.1)
                : 'transparent',
              '&:hover': {
                backgroundColor: alpha(theme.palette.primary.main, 0.15),
              },
            }}
          >
            Rechercher
          </Button>
          
          <Button
            color="primary"
            component={RouterLink}
            to="/calculator"
            startIcon={<Calculate />}
            sx={{
              px: 2,
              py: 1,
              borderRadius: 2,
              backgroundColor: isActive('/calculator')
                ? alpha(theme.palette.primary.main, 0.1)
                : 'transparent',
              '&:hover': {
                backgroundColor: alpha(theme.palette.primary.main, 0.15),
              },
            }}
          >
            Calculateur
          </Button>

          {user ? (
            <>
              <IconButton
                size="large"
                aria-label="compte de l'utilisateur"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleMenu}
                sx={{
                  color: theme.palette.primary.main,
                  backgroundColor: Boolean(anchorEl)
                    ? alpha(theme.palette.primary.main, 0.1)
                    : 'transparent',
                  '&:hover': {
                    backgroundColor: alpha(theme.palette.primary.main, 0.15),
                  },
                }}
              >
                <AccountCircle />
              </IconButton>
              <Menu
                id="menu-appbar"
                anchorEl={anchorEl}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'right',
                }}
                keepMounted
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                PaperProps={{
                  elevation: 0,
                  sx: {
                    overflow: 'visible',
                    filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.1))',
                    mt: 1.5,
                    borderRadius: 2,
                    minWidth: 180,
                    '&:before': {
                      content: '""',
                      display: 'block',
                      position: 'absolute',
                      top: 0,
                      right: 14,
                      width: 10,
                      height: 10,
                      bgcolor: 'background.paper',
                      transform: 'translateY(-50%) rotate(45deg)',
                      zIndex: 0,
                    },
                  },
                }}
              >
                <MenuItem
                  component={RouterLink}
                  to="/profile"
                  onClick={handleClose}
                  sx={{
                    borderRadius: 1,
                    mx: 1,
                    my: 0.5,
                    '&:hover': {
                      backgroundColor: alpha(theme.palette.primary.main, 0.1),
                    },
                  }}
                >
                  Profil
                </MenuItem>
                <MenuItem
                  component={RouterLink}
                  to="/questionnaire"
                  onClick={handleClose}
                  sx={{
                    borderRadius: 1,
                    mx: 1,
                    my: 0.5,
                    '&:hover': {
                      backgroundColor: alpha(theme.palette.primary.main, 0.1),
                    },
                  }}
                >
                  Questionnaire
                </MenuItem>
                {isAdmin() && (
                  <MenuItem
                    component={RouterLink}
                    to="/admin"
                    onClick={handleClose}
                    sx={{
                      borderRadius: 1,
                      mx: 1,
                      my: 0.5,
                      '&:hover': {
                        backgroundColor: alpha(theme.palette.primary.main, 0.1),
                      },
                    }}
                  >
                    Administration
                  </MenuItem>
                )}
                <Box sx={{ px: 1, py: 0.5 }}>
                  <Button
                    fullWidth
                    variant="contained"
                    onClick={handleLogout}
                    sx={{
                      borderRadius: 1,
                      background: 'linear-gradient(45deg, #1565C0, #64B5F6)',
                      textTransform: 'none',
                      '&:hover': {
                        background: 'linear-gradient(45deg, #1565C0, #42A5F5)',
                      },
                    }}
                  >
                    Se déconnecter
                  </Button>
                </Box>
              </Menu>
            </>
          ) : (
            <>
              <Button
                color="primary"
                component={RouterLink}
                to="/login"
                sx={{
                  px: 2,
                  py: 1,
                  borderRadius: 2,
                  backgroundColor: isActive('/login')
                    ? alpha(theme.palette.primary.main, 0.1)
                    : 'transparent',
                  '&:hover': {
                    backgroundColor: alpha(theme.palette.primary.main, 0.15),
                  },
                }}
              >
                Se connecter
              </Button>
              <Button
                variant="contained"
                component={RouterLink}
                to="/register"
                sx={{
                  px: 2,
                  py: 1,
                  borderRadius: 2,
                  background: 'linear-gradient(45deg, #1565C0, #64B5F6)',
                  textTransform: 'none',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #1565C0, #42A5F5)',
                  },
                }}
              >
                S'inscrire
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar; 