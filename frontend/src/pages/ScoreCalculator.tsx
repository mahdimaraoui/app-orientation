import React, { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Button,
  SelectChangeEvent,
  Grid,
  Divider,
  useTheme,
  alpha,
  keyframes,
} from '@mui/material';
import { BacType } from '../types';
import { BAC_TYPES } from '../config/constants';
import { ErrorMessage } from '../components/ErrorMessage';
import { Calculate, School, Timeline, EmojiEvents } from '@mui/icons-material';

// Define the subjects and coefficients for each Bac type
const BAC_CONFIGS = {
  'Mathématiques': {
    subjects: [
      { name: 'Mathématiques', coefficient: 4 },
      { name: 'Physique', coefficient: 4 },
      { name: 'Sciences (SVT)', coefficient: 1 },
      { name: 'Français', coefficient: 1 },
      { name: 'Anglais', coefficient: 1 },
      { name: 'Arabe', coefficient: 1 },
      { name: 'Philosophie', coefficient: 1 },
      { name: 'Sport', coefficient: 1 },
      { name: 'Informatique', coefficient: 1 },
      { name: 'Option', coefficient: 1 }
    ],
    formula: (moyenne: number, scores: Record<string, string>) => {
      const mathsScore = parseFloat(scores['Mathématiques'] || '0');
      const physicsScore = parseFloat(scores['Physique'] || '0');
      const scienceScore = parseFloat(scores['Sciences (SVT)'] || '0');
      const frenchScore = parseFloat(scores['Français'] || '0');
      const englishScore = parseFloat(scores['Anglais'] || '0');
      const optionScore = parseFloat(scores['Option'] || '0');

      return (4 * moyenne) + 
             (2 * mathsScore) + 
             (1.5 * physicsScore) + 
             (0.5 * scienceScore) + 
             frenchScore + 
             englishScore + 
             optionScore;
    },
    formulaText: 'FG = 4×moyen + 2×Maths + 1.5×Physique + 0.5×Science + Français + Anglais + Option'
  },
  'Sciences expérimentales': {
    subjects: [
      { name: 'Mathématiques', coefficient: 3 },
      { name: 'Sciences (SVT)', coefficient: 4 },
      { name: 'Physique', coefficient: 4 },
      { name: 'Français', coefficient: 1 },
      { name: 'Anglais', coefficient: 1 },
      { name: 'Arabe', coefficient: 1 },
      { name: 'Philosophie', coefficient: 2 },
      { name: 'Sport', coefficient: 1 },
      { name: 'Informatique', coefficient: 1 },
      { name: 'Option', coefficient: 1 }
    ],
    formula: (moyenne: number, scores: Record<string, string>) => {
      const mathsScore = parseFloat(scores['Mathématiques'] || '0');
      const scienceScore = parseFloat(scores['Sciences (SVT)'] || '0');
      const physicsScore = parseFloat(scores['Physique'] || '0');
      const frenchScore = parseFloat(scores['Français'] || '0');
      const englishScore = parseFloat(scores['Anglais'] || '0');
      const optionScore = parseFloat(scores['Option'] || '0');

      return (4 * moyenne) + 
             (2 * mathsScore) + 
             (1.5 * scienceScore) + 
             (1.5 * physicsScore) + 
             frenchScore + 
             englishScore + 
             optionScore;
    },
    formulaText: 'FG = 4×moyen + 2×Maths + 1.5×Science SVT + 1.5×Physique + Français + Anglais + Option'
  },
  'Sciences techniques': {
    subjects: [
      { name: 'Mathématiques', coefficient: 3 },
      { name: 'Physique', coefficient: 3 },
      { name: 'Technologie', coefficient: 3 },
      { name: 'Technologie TP', coefficient: 1 },
      { name: 'Français', coefficient: 1 },
      { name: 'Anglais', coefficient: 1 },
      { name: 'Arabe', coefficient: 1 },
      { name: 'Philosophie', coefficient: 2 },
      { name: 'Sport', coefficient: 1 },
      { name: 'Informatique', coefficient: 1 },
      { name: 'Option', coefficient: 1 }
    ],
    formula: (moyenne: number, scores: Record<string, string>) => {
      const mathsScore = parseFloat(scores['Mathématiques'] || '0');
      const physicsScore = parseFloat(scores['Physique'] || '0');
      const techScore = parseFloat(scores['Technologie'] || '0');
      const frenchScore = parseFloat(scores['Français'] || '0');
      const englishScore = parseFloat(scores['Anglais'] || '0');
      const optionScore = parseFloat(scores['Option'] || '0');

      return (4 * moyenne) + 
             mathsScore + 
             physicsScore + 
             frenchScore + 
             englishScore + 
             (1.5 * techScore) + 
             optionScore;
    },
    formulaText: 'FG = 4×moyen + Maths + Physique + Français + Anglais + 1.5×Technologie + Option'
  },
  'Sciences informatiques': {
    subjects: [
      { name: 'Mathématiques', coefficient: 3 },
      { name: 'Algorithme et Programmation', coefficient: 2 },
      { name: 'Physique', coefficient: 2 },
      { name: 'TIC', coefficient: 1.5 },
      { name: 'Base de données', coefficient: 1.5 },
      { name: 'Français', coefficient: 1 },
      { name: 'Anglais', coefficient: 1 },
      { name: 'Arabe', coefficient: 1 },
      { name: 'Philosophie', coefficient: 1 },
      { name: 'Sport', coefficient: 1 },
      { name: 'Option', coefficient: 1 }
    ],
    formula: (moyenne: number, scores: Record<string, string>) => {
      const mathsScore = parseFloat(scores['Mathématiques'] || '0');
      const algoScore = parseFloat(scores['Algorithme et Programmation'] || '0');
      const physicsScore = parseFloat(scores['Physique'] || '0');
      const ticScore = parseFloat(scores['TIC'] || '0');
      const dbScore = parseFloat(scores['Base de données'] || '0');
      const frenchScore = parseFloat(scores['Français'] || '0');
      const englishScore = parseFloat(scores['Anglais'] || '0');
      const optionScore = parseFloat(scores['Option'] || '0');

      return (4 * moyenne) + 
             (1.5 * mathsScore) + 
             (1.5 * algoScore) + 
             (0.5 * physicsScore) + 
             (0.5 * ticScore) + 
             (0.5 * dbScore) + 
             frenchScore + 
             englishScore + 
             optionScore;
    },
    formulaText: 'FG = 4×moyen + 1.5×Math + 1.5×Algorithme et Programmation + 0.5×Physique + 0.5×TIC + 0.5×BD + Français + Anglais + Option'
  },
  'Économie et gestion': {
    subjects: [
      { name: 'Économie', coefficient: 2 },
      { name: 'Gestion', coefficient: 4 },
      { name: 'Histoire/Géographie', coefficient: 2 },
      { name: 'Mathématiques', coefficient: 2 },
      { name: 'Français', coefficient: 1 },
      { name: 'Anglais', coefficient: 1 },
      { name: 'Arabe', coefficient: 1 },
      { name: 'Philosophie', coefficient: 1 },
      { name: 'Informatique', coefficient: 1 },
      { name: 'Sport', coefficient: 1 },
      { name: 'Option', coefficient: 1 }
    ],
    formula: (moyenne: number, scores: Record<string, string>) => {
      const ecoScore = parseFloat(scores['Économie'] || '0');
      const gestionScore = parseFloat(scores['Gestion'] || '0');
      const histGeoScore = parseFloat(scores['Histoire/Géographie'] || '0');
      const mathsScore = parseFloat(scores['Mathématiques'] || '0');
      const frenchScore = parseFloat(scores['Français'] || '0');
      const englishScore = parseFloat(scores['Anglais'] || '0');
      const optionScore = parseFloat(scores['Option'] || '0');

      return (4 * moyenne) + 
             (1.5 * ecoScore) + 
             (1.5 * gestionScore) + 
             (0.5 * histGeoScore) + 
             (0.5 * mathsScore) + 
             frenchScore + 
             englishScore + 
             optionScore;
    },
    formulaText: 'FG = 4×moyen + 1.5×Économie + 1.5×Gestion + 0.5×Histoire/Géo + 0.5×Maths + Français + Anglais + Option'
  },
  'Lettres': {
    subjects: [
      { name: 'Français', coefficient: 1 },
      { name: 'Anglais', coefficient: 1 },
      { name: 'Arabe', coefficient: 1 },
      { name: 'Philosophie', coefficient: 1 },
      { name: 'Histoire/Géographie', coefficient: 1 },
      { name: 'Sport', coefficient: 1 },
      { name: 'Informatique', coefficient: 1 },
      { name: 'Option', coefficient: 1 }
    ],
    formula: (moyenne: number, scores: Record<string, string>) => {
      const frenchScore = parseFloat(scores['Français'] || '0');
      const englishScore = parseFloat(scores['Anglais'] || '0');
      const arabicScore = parseFloat(scores['Arabe'] || '0');
      const philosophyScore = parseFloat(scores['Philosophie'] || '0');
      const histGeoScore = parseFloat(scores['Histoire/Géographie'] || '0');
      const optionScore = parseFloat(scores['Option'] || '0');

      return (4 * moyenne) + 
             frenchScore + 
             englishScore + 
             (1.5 * arabicScore) + 
             (1.5 * philosophyScore) + 
             histGeoScore + 
             optionScore;
    },
    formulaText: 'FG = 4×moyen + Français + Anglais + 1.5×Arabe + 1.5×Philo + Histoire/Géo + Option'
  },
  'Sport': {
    subjects: [
      { name: 'Français', coefficient: 1 },
      { name: 'Anglais', coefficient: 1 },
      { name: 'Arabe', coefficient: 1 },
      { name: 'Philosophie', coefficient: 1 },
      { name: 'Education Physique', coefficient: 1 },
      { name: 'Mathématiques', coefficient: 1 },
      { name: 'Sciences biologiques', coefficient: 1 },
      { name: 'Spécialité Sport', coefficient: 3 },
      { name: 'Sport pratique', coefficient: 1 },
      { name: 'Physique', coefficient: 1 },
      { name: 'Informatique', coefficient: 1 },
      { name: 'Option', coefficient: 1 }
    ],
    formula: (moyenne: number, scores: Record<string, string>) => {
      const frenchScore = parseFloat(scores['Français'] || '0');
      const englishScore = parseFloat(scores['Anglais'] || '0');
      const philosophyScore = parseFloat(scores['Philosophie'] || '0');
      const edPhysScore = parseFloat(scores['Education Physique'] || '0');
      const biologyScore = parseFloat(scores['Sciences biologiques'] || '0');
      const specialtyScore = parseFloat(scores['Spécialité Sport'] || '0');
      const practicalScore = parseFloat(scores['Sport pratique'] || '0');
      const physicsScore = parseFloat(scores['Physique'] || '0');
      const optionScore = parseFloat(scores['Option'] || '0');

      return (4 * moyenne) + 
             frenchScore + 
             englishScore + 
             (0.5 * philosophyScore) + 
             (0.5 * edPhysScore) + 
             (1.5 * biologyScore) + 
             specialtyScore + 
             practicalScore + 
             (0.5 * physicsScore) + 
             optionScore;
    },
    formulaText: 'FG = 4×moyen + Français + Anglais + 0.5×Philo + 0.5×Sport(Education Phy) + 1.5×Sciences biologiques + Spécialité Sport + Sport pratique + 0.5×Physique + Option'
  },
  'Autre': {
    subjects: [
      { name: 'Option', coefficient: 1 }
    ],
    formula: (moyenne: number, scores: Record<string, string>) => {
      return 4 * moyenne;
    },
    formulaText: 'FG = 4×moyenne'
  }
};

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

export const ScoreCalculator: React.FC = () => {
  const theme = useTheme();
  const [bacType, setBacType] = useState<BacType | ''>('');
  const [scores, setScores] = useState<Record<string, string>>({});
  const [moyenne, setMoyenne] = useState<string>('');
  const [finalScore, setFinalScore] = useState<number | null>(null);
  const [moyenneCalculee, setMoyenneCalculee] = useState<number | null>(null);
  const [error, setError] = useState('');

  const handleBacTypeChange = (event: SelectChangeEvent) => {
    setBacType(event.target.value as BacType);
    setScores({});
    setMoyenne('');
    setFinalScore(null);
    setMoyenneCalculee(null);
    setError('');
  };

  const handleScoreChange = (subject: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    if (value === '' || (!isNaN(parseFloat(value)) && parseFloat(value) <= 20)) {
      setScores(prev => ({ ...prev, [subject]: value }));
      setFinalScore(null);
      setError('');
    }
  };

  const calculateMoyenne = () => {
    if (!bacType || !(bacType in BAC_CONFIGS)) {
      setError('Veuillez sélectionner un type de Bac valide');
      return;
    }

    let totalCoefficient = 0;
    let totalPoints = 0;
    let missingScores = false;

    BAC_CONFIGS[bacType as keyof typeof BAC_CONFIGS].subjects.forEach(subject => {
      const score = parseFloat(scores[subject.name] || '');
      if (isNaN(score)) {
        missingScores = true;
        return;
      }
      if (score < 0 || score > 20) {
        setError('Les notes doivent être comprises entre 0 et 20');
        return;
      }
      totalPoints += score * subject.coefficient;
      totalCoefficient += subject.coefficient;
    });

    if (missingScores) {
      setError('Veuillez entrer toutes les notes');
      return;
    }

    const calculatedMoyenne = totalPoints / totalCoefficient;
    setMoyenneCalculee(calculatedMoyenne);
    setError('');
  };

  const calculateFinalScore = () => {
    if (!bacType || !moyenneCalculee || !(bacType in BAC_CONFIGS)) {
      setError('Veuillez d\'abord calculer la moyenne');
      return;
    }

    const config = BAC_CONFIGS[bacType as keyof typeof BAC_CONFIGS];
    const score = config.formula(moyenneCalculee, scores);
    setFinalScore(score);
    setError('');
  };

  const currentBacConfig = bacType && (bacType in BAC_CONFIGS) ? BAC_CONFIGS[bacType as keyof typeof BAC_CONFIGS] : null;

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
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 4 }}>
              <Calculate
                sx={{
                  fontSize: 40,
                  mr: 2,
                  color: theme.palette.primary.main,
                  animation: `${float} 3s ease-in-out infinite`,
                }}
              />
              <Typography
                variant="h4"
                component="h1"
                sx={{
                  fontWeight: 700,
                  background: 'linear-gradient(45deg, #1565C0, #64B5F6)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                Calculateur de Score
              </Typography>
            </Box>

            {error && <ErrorMessage message={error} />}

            <FormControl
              fullWidth
              sx={{
                mb: 4,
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
                {BAC_TYPES.filter(type => type !== 'Autre').map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {currentBacConfig && (
              <Box sx={{ animation: `${fadeIn} 0.6s ease-out` }}>
                <Typography
                  variant="h6"
                  gutterBottom
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    color: theme.palette.primary.main,
                    '&::before, &::after': {
                      content: '""',
                      flex: 1,
                      borderBottom: `2px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                      mx: 2,
                    },
                  }}
                >
                  Notes des matières
                </Typography>

                <Grid container spacing={2} sx={{ mb: 4 }}>
                  {currentBacConfig.subjects.map((subject, index) => (
                    <Grid
                      item
                      xs={12}
                      sm={6}
                      md={4}
                      key={subject.name}
                      sx={{ animation: `${fadeIn} 0.6s ease-out ${index * 0.1}s` }}
                    >
                      <TextField
                        fullWidth
                        label={`${subject.name} (Coef: ${subject.coefficient})`}
                        type="number"
                        value={scores[subject.name] || ''}
                        onChange={handleScoreChange(subject.name)}
                        inputProps={{ min: 0, max: 20, step: 0.01 }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            transition: 'all 0.2s',
                            '&:hover': {
                              backgroundColor: alpha(theme.palette.primary.main, 0.05),
                            },
                          },
                        }}
                      />
                    </Grid>
                  ))}
                </Grid>

                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
                  <Button
                    variant="contained"
                    onClick={calculateMoyenne}
                    startIcon={<Timeline />}
                    sx={{
                      minWidth: 200,
                      py: 1.5,
                      background: 'linear-gradient(45deg, #1565C0, #64B5F6)',
                      boxShadow: '0 4px 12px rgba(21, 101, 192, 0.3)',
                      transition: 'all 0.3s',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: '0 6px 16px rgba(21, 101, 192, 0.4)',
                      },
                    }}
                  >
                    Calculer la moyenne
                  </Button>
                </Box>

                {moyenneCalculee !== null && (
                  <Box sx={{ animation: `${fadeIn} 0.6s ease-out` }}>
                    <Typography
                      variant="h6"
                      align="center"
                      sx={{
                        color: theme.palette.primary.main,
                        fontWeight: 600,
                        mb: 2,
                      }}
                    >
                      Moyenne: {moyenneCalculee.toFixed(2)}/20
                    </Typography>

                    <Divider sx={{ my: 3 }} />

                    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
                      <Button
                        variant="contained"
                        onClick={calculateFinalScore}
                        startIcon={<EmojiEvents />}
                        sx={{
                          minWidth: 200,
                          py: 1.5,
                          background: 'linear-gradient(45deg, #1565C0, #64B5F6)',
                          boxShadow: '0 4px 12px rgba(21, 101, 192, 0.3)',
                          transition: 'all 0.3s',
                          '&:hover': {
                            transform: 'translateY(-2px)',
                            boxShadow: '0 6px 16px rgba(21, 101, 192, 0.4)',
                          },
                        }}
                      >
                        Calculer le score final
                      </Button>
                    </Box>

                    {finalScore !== null && (
                      <Box sx={{ animation: `${fadeIn} 0.6s ease-out` }}>
                        <Typography
                          variant="h5"
                          align="center"
                          sx={{
                            fontWeight: 700,
                            background: 'linear-gradient(45deg, #1565C0, #64B5F6)',
                            backgroundClip: 'text',
                            WebkitBackgroundClip: 'text',
                            color: 'transparent',
                            mb: 1,
                          }}
                        >
                          Score Final: {finalScore.toFixed(2)}
                        </Typography>
                        <Typography
                          variant="body2"
                          align="center"
                          sx={{
                            color: theme.palette.text.secondary,
                            fontStyle: 'italic',
                            mt: 1,
                          }}
                        >
                          {currentBacConfig.formulaText}
                        </Typography>
                      </Box>
                    )}
                  </Box>
                )}
              </Box>
            )}
            {bacType && !currentBacConfig && (
              <Typography
                variant="h6"
                align="center"
                color="error"
                sx={{ mt: 4, animation: `${fadeIn} 0.6s ease-out` }}
              >
                Le calculateur pour le Bac {bacType} n'est pas encore disponible.
                Pour le moment, les Bac supportés sont: Mathématiques, Sciences Expérimentales, Technique, Informatique, Économie et Gestion, Lettres, et Sport.
              </Typography>
            )}
          </Paper>
        </Box>
      </Container>
    </Box>
  );
};