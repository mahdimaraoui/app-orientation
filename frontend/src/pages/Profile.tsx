import React from 'react';
import {
  Container,
  Box,
  Paper,
  Typography,
  Grid,
  Divider,
  Button,
  useTheme,
  alpha,
  keyframes,
} from '@mui/material';
import { useAuth } from '../contexts/AuthContext';
import { useUserData } from '../hooks/useUserData';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { Link as RouterLink } from 'react-router-dom';
import {
  Person,
  Email,
  School,
  Calculate,
  LocationOn,
  NavigateNext,
  QuestionAnswer,
} from '@mui/icons-material';

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const float = keyframes`
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    transform: translateY(0px);
  }
`;

export const Profile: React.FC = () => {
  const { user } = useAuth();
  const { userData, loading, error } = useUserData();
  const theme = useTheme();

  if (loading) {
    return <LoadingSpinner />;
  }

  const hasQuestionnaireData = userData?.bacType && userData?.score && userData?.currentRegion;

  return (
    <Box
      sx={{
        minHeight: '100vh',
        pt: 4,
        pb: 8,
        background: 'linear-gradient(135deg, #ffffff 0%, #e3f2fd 50%, #bbdefb 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Animated background circles */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          overflow: 'hidden',
          zIndex: 0,
          opacity: 0.5,
          pointerEvents: 'none',
        }}
      >
        {[...Array(3)].map((_, i) => (
          <Box
            key={i}
            sx={{
              position: 'absolute',
              width: '300px',
              height: '300px',
              borderRadius: '50%',
              background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.primary.light, 0.1)} 100%)`,
              animation: `${float} ${4 + i}s ease-in-out infinite`,
              top: `${20 + i * 30}%`,
              left: `${10 + i * 40}%`,
              transform: 'translate(-50%, -50%)',
            }}
          />
        ))}
      </Box>

      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ animation: `${fadeIn} 0.6s ease-out` }}>
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 700,
              mb: 4,
              textAlign: 'center',
              background: 'linear-gradient(45deg, #1565C0, #64B5F6)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              textShadow: '0 4px 12px rgba(21, 101, 192, 0.1)',
            }}
          >
            Mon Profil
          </Typography>

          {error && <ErrorMessage message={error} />}

          <Paper
            elevation={8}
            sx={{
              p: 4,
              borderRadius: 3,
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
            }}
          >
            <Box sx={{ animation: `${fadeIn} 0.6s ease-out 0.1s` }}>
              <Typography
                variant="h5"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  color: theme.palette.primary.main,
                  mb: 3,
                }}
              >
                <Person /> Informations personnelles
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      mb: 1,
                    }}
                  >
                    <Person sx={{ color: alpha(theme.palette.primary.main, 0.7) }} />
                    <Typography variant="subtitle2" color="text.secondary">
                      Nom complet
                    </Typography>
                  </Box>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    {user?.fullName}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      mb: 1,
                    }}
                  >
                    <Email sx={{ color: alpha(theme.palette.primary.main, 0.7) }} />
                    <Typography variant="subtitle2" color="text.secondary">
                      Email
                    </Typography>
                  </Box>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    {user?.email}
                  </Typography>
                </Grid>
              </Grid>
            </Box>

            <Divider sx={{ my: 4 }} />

            {!hasQuestionnaireData ? (
              <Box
                sx={{
                  textAlign: 'center',
                  py: 4,
                  animation: `${fadeIn} 0.6s ease-out 0.2s`,
                }}
              >
                <QuestionAnswer
                  sx={{
                    fontSize: 64,
                    color: alpha(theme.palette.primary.main, 0.2),
                    mb: 2,
                    animation: `${float} 3s ease-in-out infinite`,
                  }}
                />
                <Typography
                  variant="h6"
                  sx={{
                    color: theme.palette.text.secondary,
                    mb: 3,
                    maxWidth: 600,
                    mx: 'auto',
                  }}
                >
                  Pour voir vos informations d'orientation, veuillez remplir le questionnaire.
                </Typography>
                <Button
                  component={RouterLink}
                  to="/questionnaire"
                  variant="contained"
                  endIcon={<NavigateNext />}
                  sx={{
                    px: 4,
                    py: 1.5,
                    borderRadius: 2,
                    background: 'linear-gradient(45deg, #1565C0, #64B5F6)',
                    boxShadow: '0 4px 12px rgba(21, 101, 192, 0.3)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 6px 16px rgba(21, 101, 192, 0.4)',
                    },
                  }}
                >
                  Remplir le questionnaire
                </Button>
              </Box>
            ) : (
              <>
                <Box sx={{ animation: `${fadeIn} 0.6s ease-out 0.2s` }}>
                  <Typography
                    variant="h5"
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      color: theme.palette.primary.main,
                      mb: 3,
                    }}
                  >
                    <School /> Informations académiques
                  </Typography>
                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1,
                          mb: 1,
                        }}
                      >
                        <School sx={{ color: alpha(theme.palette.primary.main, 0.7) }} />
                        <Typography variant="subtitle2" color="text.secondary">
                          Type de Bac
                        </Typography>
                      </Box>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {userData?.bacType}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1,
                          mb: 1,
                        }}
                      >
                        <Calculate sx={{ color: alpha(theme.palette.primary.main, 0.7) }} />
                        <Typography variant="subtitle2" color="text.secondary">
                          Score
                        </Typography>
                      </Box>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {userData?.score}
                      </Typography>
                    </Grid>
                  </Grid>
                </Box>

                <Divider sx={{ my: 4 }} />

                <Box sx={{ animation: `${fadeIn} 0.6s ease-out 0.3s` }}>
                  <Typography
                    variant="h5"
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      color: theme.palette.primary.main,
                      mb: 3,
                    }}
                  >
                    <LocationOn /> Informations régionales
                  </Typography>
                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1,
                          mb: 1,
                        }}
                      >
                        <LocationOn sx={{ color: alpha(theme.palette.primary.main, 0.7) }} />
                        <Typography variant="subtitle2" color="text.secondary">
                          Région actuelle
                        </Typography>
                      </Box>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {userData?.currentRegion}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1,
                          mb: 1,
                        }}
                      >
                        <LocationOn sx={{ color: alpha(theme.palette.primary.main, 0.7) }} />
                        <Typography variant="subtitle2" color="text.secondary">
                          Région d'études préférée
                        </Typography>
                      </Box>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {userData?.preferredRegion || 'Non spécifiée'}
                      </Typography>
                    </Grid>
                  </Grid>
                </Box>
              </>
            )}
          </Paper>
        </Box>
      </Container>
    </Box>
  );
}; 