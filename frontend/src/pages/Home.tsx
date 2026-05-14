import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  useTheme,
  alpha,
  keyframes,
  Paper,
} from '@mui/material';
import {
  Search as SearchIcon,
  Calculate as CalculateIcon,
  QuestionAnswer as QuestionAnswerIcon,
  School as SchoolIcon,
  NavigateNext as NavigateNextIcon,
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

const features = [
  {
    title: 'Rechercher des universités',
    description: 'Trouvez les universités qui correspondent à vos critères',
    icon: <SearchIcon fontSize="large" />,
    action: '/search',
    buttonText: 'Commencer la recherche',
    gradient: 'linear-gradient(135deg, #FF6B6B, #FF8E8E)',
  },
  {
    title: 'Calculer votre score',
    description: 'Calculez votre score en fonction de vos notes au bac',
    icon: <CalculateIcon fontSize="large" />,
    action: '/calculator',
    buttonText: 'Calculer mon score',
    gradient: 'linear-gradient(135deg, #4CAF50, #81C784)',
  },
  {
    title: 'Questionnaire d\'orientation',
    description: 'Répondez à quelques questions pour trouver votre voie',
    icon: <QuestionAnswerIcon fontSize="large" />,
    action: '/questionnaire',
    buttonText: 'Commencer le questionnaire',
    gradient: 'linear-gradient(135deg, #2196F3, #64B5F6)',
  },
  {
    title: 'Explorer les universités',
    description: 'Découvrez toutes les universités disponibles',
    icon: <SchoolIcon fontSize="large" />,
    action: '/search',
    buttonText: 'Explorer',
    gradient: 'linear-gradient(135deg, #9C27B0, #BA68C8)',
  },
];

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const theme = useTheme();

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

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Box
          sx={{
            mt: 8,
            mb: 6,
            textAlign: 'center',
            animation: `${fadeIn} 0.6s ease-out`,
          }}
        >
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontWeight: 700,
              mb: 2,
              background: 'linear-gradient(45deg, #1565C0, #64B5F6)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              textShadow: '0 4px 12px rgba(21, 101, 192, 0.1)',
            }}
          >
            Orientation Universitaire
          </Typography>
          <Typography
            variant="h5"
            sx={{
              color: theme.palette.text.secondary,
              maxWidth: 800,
              mx: 'auto',
              lineHeight: 1.6,
            }}
          >
            Trouvez l'université qui vous correspond et planifiez votre avenir académique
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={6}
              key={index}
              sx={{
                animation: `${fadeIn} 0.6s ease-out ${index * 0.1}s`,
              }}
            >
              <Paper
                elevation={8}
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: 3,
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s ease',
                  overflow: 'hidden',
                  position: 'relative',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 12px 32px rgba(0, 0, 0, 0.15)',
                    '& .feature-icon': {
                      transform: 'scale(1.1) translateY(-2px)',
                    },
                  },
                }}
              >
                <Box
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: feature.gradient,
                  }}
                />
                <CardContent sx={{ flexGrow: 1, p: 4 }}>
                  <Box
                    className="feature-icon"
                    sx={{
                      display: 'flex',
                      justifyContent: 'center',
                      mb: 3,
                      transition: 'transform 0.3s ease',
                      '& > svg': {
                        fontSize: 48,
                        color: alpha(theme.palette.primary.main, 0.9),
                      },
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Typography
                    gutterBottom
                    variant="h5"
                    component="h2"
                    align="center"
                    sx={{
                      fontWeight: 600,
                      mb: 2,
                    }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography
                    align="center"
                    sx={{
                      color: theme.palette.text.secondary,
                      mb: 3,
                    }}
                  >
                    {feature.description}
                  </Typography>
                </CardContent>
                <CardActions sx={{ justifyContent: 'center', p: 3, pt: 0 }}>
                  <Button
                    variant="contained"
                    onClick={() => navigate(feature.action)}
                    endIcon={<NavigateNextIcon />}
                    sx={{
                      px: 3,
                      py: 1,
                      borderRadius: 2,
                      background: feature.gradient,
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: '0 6px 16px rgba(0, 0, 0, 0.2)',
                      },
                    }}
                  >
                    {feature.buttonText}
                  </Button>
                </CardActions>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}; 