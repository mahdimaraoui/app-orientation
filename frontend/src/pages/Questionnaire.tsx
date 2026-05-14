import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Paper,
  Stepper,
  Step,
  StepLabel,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  SelectChangeEvent,
  useTheme,
  alpha,
  keyframes,
  StepConnector,
  stepConnectorClasses,
  styled,
} from '@mui/material';
import { BacType, Region } from '../types';
import { BAC_TYPES, REGIONS } from '../config/constants';
import { ErrorMessage } from '../components/ErrorMessage';
import { useAuth } from '../contexts/AuthContext';
import {
  School,
  Calculate,
  LocationOn,
  NavigateNext,
  NavigateBefore,
  CheckCircle,
} from '@mui/icons-material';

const steps = [
  { label: 'Type de Bac', icon: School },
  { label: 'Score', icon: Calculate },
  { label: 'Région', icon: LocationOn },
];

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

const ColorlibConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 22,
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      backgroundImage: 'linear-gradient(45deg, #1565C0, #64B5F6)',
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      backgroundImage: 'linear-gradient(45deg, #1565C0, #64B5F6)',
    },
  },
  [`& .${stepConnectorClasses.line}`]: {
    height: 3,
    border: 0,
    backgroundColor: alpha(theme.palette.primary.main, 0.1),
    borderRadius: 1,
  },
}));

const ColorlibStepIconRoot = styled('div')<{
  ownerState: { completed?: boolean; active?: boolean };
}>(({ theme, ownerState }) => ({
  backgroundColor: alpha(theme.palette.primary.main, 0.1),
  zIndex: 1,
  color: theme.palette.text.secondary,
  width: 50,
  height: 50,
  display: 'flex',
  borderRadius: '50%',
  justifyContent: 'center',
  alignItems: 'center',
  transition: 'all 0.3s ease',
  ...(ownerState.active && {
    backgroundImage: 'linear-gradient(45deg, #1565C0, #64B5F6)',
    boxShadow: '0 4px 10px 0 rgba(0,0,0,.25)',
    color: '#fff',
  }),
  ...(ownerState.completed && {
    backgroundImage: 'linear-gradient(45deg, #1565C0, #64B5F6)',
    color: '#fff',
  }),
}));

export const Questionnaire: React.FC = () => {
  const theme = useTheme();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [error, setError] = useState('');

  // États pour les réponses
  const [bacType, setBacType] = useState<BacType | ''>('');
  const [score, setScore] = useState('');
  const [currentRegion, setCurrentRegion] = useState<Region | ''>('');
  const [preferredRegion, setPreferredRegion] = useState<Region | ''>('');

  const saveQuestionnaireData = () => {
    if (!user) return;
    
    const userData = {
      bacType,
      score,
      currentRegion,
      preferredRegion
    };

    localStorage.setItem(`userData_${user.id}`, JSON.stringify(userData));
  };

  const handleNext = () => {
    setError('');

    // Validation pour chaque étape
    if (activeStep === 0 && !bacType) {
      setError('Veuillez sélectionner votre type de Bac');
      return;
    }

    if (activeStep === 1) {
      const scoreNum = parseFloat(score);
      if (!score || isNaN(scoreNum)) {
        setError('Veuillez entrer un score valide');
        return;
      }
    }

    if (activeStep === 2) {
      if (!currentRegion) {
        setError('Veuillez sélectionner votre région actuelle');
        return;
      }
      if (!preferredRegion) {
        setError('Veuillez sélectionner votre région d\'études préférée');
        return;
      }

      // Save data and navigate
      saveQuestionnaireData();
      navigate('/search', {
        state: {
          bacType,
          score,
          regions: [preferredRegion], // Pass as array for backward compatibility
        },
      });
      return;
    }

    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
    setError('');
  };

  const handleBacTypeChange = (event: SelectChangeEvent<string>) => {
    setBacType(event.target.value as BacType);
  };

  const handleScoreChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    if (value === '' || !isNaN(parseFloat(value))) {
      setScore(value);
    }
  };

  const handleCurrentRegionChange = (event: SelectChangeEvent<string>) => {
    setCurrentRegion(event.target.value as Region);
  };

  const handlePreferredRegionChange = (event: SelectChangeEvent<string>) => {
    setPreferredRegion(event.target.value as Region);
  };

  const ColorlibStepIcon = (props: any) => {
    const { active, completed, className, icon } = props;
    const StepIcon = steps[icon - 1].icon;

    return (
      <ColorlibStepIconRoot ownerState={{ completed, active }} className={className}>
        <StepIcon />
      </ColorlibStepIconRoot>
    );
  };

  const getStepContent = (step: number) => {
    switch (step) {
      case 0:
        return (
          <FormControl
            fullWidth
            sx={{
              animation: `${fadeIn} 0.6s ease-out`,
              '& .MuiOutlinedInput-root': {
                transition: 'all 0.2s',
                '&:hover': {
                  backgroundColor: alpha(theme.palette.primary.main, 0.05),
                },
              },
            }}
          >
            <InputLabel>Type de Bac</InputLabel>
            <Select
              value={bacType}
              label="Type de Bac"
              onChange={handleBacTypeChange}
              startAdornment={
                <School sx={{ ml: 1, mr: 1, color: theme.palette.primary.main }} />
              }
            >
              {BAC_TYPES.map((type) => (
                <MenuItem key={type} value={type}>
                  {type}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        );
      case 1:
        return (
          <TextField
            fullWidth
            label="Votre score"
            type="number"
            value={score}
            onChange={handleScoreChange}
            helperText="Entrez votre score"
            sx={{
              animation: `${fadeIn} 0.6s ease-out`,
              '& .MuiOutlinedInput-root': {
                transition: 'all 0.2s',
                '&:hover': {
                  backgroundColor: alpha(theme.palette.primary.main, 0.05),
                },
              },
            }}
            InputProps={{
              startAdornment: (
                <Calculate sx={{ ml: 1, mr: 1, color: theme.palette.primary.main }} />
              ),
            }}
          />
        );
      case 2:
        return (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
              animation: `${fadeIn} 0.6s ease-out`,
            }}
          >
            <FormControl
              fullWidth
              sx={{
                '& .MuiOutlinedInput-root': {
                  transition: 'all 0.2s',
                  '&:hover': {
                    backgroundColor: alpha(theme.palette.primary.main, 0.05),
                  },
                },
              }}
            >
              <InputLabel>Votre région actuelle</InputLabel>
              <Select
                value={currentRegion}
                label="Votre région actuelle"
                onChange={handleCurrentRegionChange}
                startAdornment={
                  <LocationOn sx={{ ml: 1, mr: 1, color: theme.palette.primary.main }} />
                }
                MenuProps={{
                  disableScrollLock: true,
                  PaperProps: {
                    style: {
                      maxHeight: 300
                    }
                  }
                }}
              >
                {REGIONS.map((region) => (
                  <MenuItem key={region} value={region}>
                    {region}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl
              fullWidth
              sx={{
                '& .MuiOutlinedInput-root': {
                  transition: 'all 0.2s',
                  '&:hover': {
                    backgroundColor: alpha(theme.palette.primary.main, 0.05),
                  },
                },
              }}
            >
              <InputLabel>Région d'études préférée</InputLabel>
              <Select
                value={preferredRegion}
                label="Région d'études préférée"
                onChange={handlePreferredRegionChange}
                startAdornment={
                  <LocationOn sx={{ ml: 1, mr: 1, color: theme.palette.primary.main }} />
                }
                MenuProps={{
                  disableScrollLock: true,
                  PaperProps: {
                    style: {
                      maxHeight: 300
                    }
                  }
                }}
              >
                {REGIONS.map((region) => (
                  <MenuItem key={region} value={region}>
                    {region}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        );
      default:
        return 'Étape inconnue';
    }
  };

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

      <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ animation: `${fadeIn} 0.6s ease-out` }}>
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
            <Typography
              variant="h4"
              component="h1"
              align="center"
              sx={{
                mb: 4,
                fontWeight: 700,
                background: 'linear-gradient(45deg, #1565C0, #64B5F6)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
              }}
            >
              Questionnaire d'orientation
            </Typography>

            <Stepper
              activeStep={activeStep}
              alternativeLabel
              connector={<ColorlibConnector />}
              sx={{ mb: 4 }}
            >
              {steps.map(({ label }) => (
                <Step key={label}>
                  <StepLabel StepIconComponent={ColorlibStepIcon}>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>

            {error && <ErrorMessage message={error} />}

            <Box sx={{ mt: 4, mb: 4 }}>
              {getStepContent(activeStep)}
            </Box>

            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                mt: 4,
              }}
            >
              <Button
                disabled={activeStep === 0}
                onClick={handleBack}
                startIcon={<NavigateBefore />}
                sx={{
                  color: theme.palette.text.secondary,
                  '&:not(:disabled)': {
                    '&:hover': {
                      backgroundColor: alpha(theme.palette.primary.main, 0.05),
                    },
                  },
                }}
              >
                Retour
              </Button>
              <Button
                variant="contained"
                onClick={handleNext}
                endIcon={activeStep === steps.length - 1 ? <CheckCircle /> : <NavigateNext />}
                sx={{
                  background: 'linear-gradient(45deg, #1565C0, #64B5F6)',
                  boxShadow: '0 4px 12px rgba(21, 101, 192, 0.3)',
                  transition: 'all 0.3s',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 6px 16px rgba(21, 101, 192, 0.4)',
                  },
                }}
              >
                {activeStep === steps.length - 1 ? 'Terminer' : 'Suivant'}
              </Button>
            </Box>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
}; 