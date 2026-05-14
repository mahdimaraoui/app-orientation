import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Paper,
  useTheme,
  alpha,
  keyframes,
} from '@mui/material';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { UniversityCard } from '../components/UniversityCard';
import { UniversityFilters } from '../components/UniversityFilters';
import { University, Region, BacType } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { useUserData } from '../hooks/useUserData';
import * as api from '../services/api';
import { School } from '@mui/icons-material';

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-20px);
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

interface LocationState {
  bacType?: BacType;
  score?: string;
  regions?: Region[];
}

export const UniversitySearch: React.FC = () => {
  const location = useLocation();
  const { user, isAdmin } = useAuth();
  const { userData } = useUserData();
  const theme = useTheme();
  const [universities, setUniversities] = useState<University[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  // États des filtres
  const [selectedRegion, setSelectedRegion] = useState<Region | ''>('');
  const [selectedBacType, setSelectedBacType] = useState<BacType | ''>('');
  const [minScore, setMinScore] = useState<number>(0);

  // Récupérer les filtres depuis la navigation si disponibles
  useEffect(() => {
    const state = location.state as LocationState | null;
    if (state) {
      if (state.bacType) setSelectedBacType(state.bacType);
      if (state.score) setMinScore(parseFloat(state.score));
      if (state.regions && state.regions.length > 0) {
        setSelectedRegion(state.regions[0]);
      }
    }
  }, [location]);

  // Charger les universités
  useEffect(() => {
    const fetchUniversities = async () => {
      try {
        setError('');
        const data = await api.getUniversities();
        setUniversities(data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Erreur lors du chargement des universités');
      } finally {
        setLoading(false);
      }
    };

    fetchUniversities();
  }, []);

  // Calculate effective score with regional bonus
  const getEffectiveScore = (universityRegion: Region) => {
    if (!minScore) return 0;
    
    // Apply 7% bonus only if the university is in the user's current region
    const hasRegionalBonus = userData?.currentRegion === universityRegion;
    const effectiveScore = hasRegionalBonus ? minScore * 1.07 : minScore;
    return effectiveScore;
  };

  // Filtrer les universités
  const filteredUniversities = universities.filter((university) => {
    // Filtre par région
    if (selectedRegion && university.region !== selectedRegion) {
      return false;
    }

    // Si aucun type de bac ou score n'est sélectionné, afficher toutes les universités
    if (!selectedBacType && !minScore) {
      return true;
    }

    // Vérifier chaque institut de l'université
    return university.institutes?.some(institute => {
      // Vérifier les requirements de l'institut
      return institute.requirements?.some(req => {
        // Vérifier si le type de bac correspond
        if (selectedBacType && req.bacType !== selectedBacType) {
          return false;
        }

        // Si un score est fourni, vérifier si l'étudiant a un score suffisant
        if (minScore > 0) {
          const effectiveScore = getEffectiveScore(university.region);
          // For debugging
          console.log(`University: ${university.name}, Original Score: ${minScore}, Effective Score: ${effectiveScore}, Required Score: ${req.minScore}, Has Bonus: ${userData?.currentRegion === university.region}`);
          return effectiveScore >= req.minScore;
        }

        return true;
      });
    }) || false;
  });

  const handleEdit = (university: University) => {
    // TODO: Implémenter la modification d'université
    console.log('Edit university:', university);
  };

  const handleDelete = async (university: University) => {
    try {
      setError('');
      await api.deleteUniversity(university.id);
      setUniversities((prev) => prev.filter((u) => u.id !== university.id));
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors de la suppression de l\'université');
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #FFFFFF 0%, #E3F2FD 25%, #64B5F6 50%, #1565C0 100%)',
        py: 4,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Animated background circles */}
      <Box
        sx={{
          position: 'fixed',
          width: '100%',
          height: '100%',
          top: 0,
          left: 0,
          opacity: 0.1,
          zIndex: 0,
          pointerEvents: 'none',
          '& > div': {
            position: 'absolute',
            borderRadius: '50%',
            background: 'white',
          },
          '& > div:nth-of-type(1)': {
            width: 200,
            height: 200,
            top: '10%',
            left: '10%',
            animation: `${float} 6s ease-in-out infinite`,
          },
          '& > div:nth-of-type(2)': {
            width: 150,
            height: 150,
            top: '60%',
            right: '15%',
            animation: `${float} 8s ease-in-out infinite`,
          },
          '& > div:nth-of-type(3)': {
            width: 100,
            height: 100,
            bottom: '10%',
            left: '20%',
            animation: `${float} 7s ease-in-out infinite`,
          },
        }}
      >
        <div />
        <div />
        <div />
      </Box>

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Paper
          elevation={24}
          sx={{
            p: 4,
            borderRadius: 2,
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            animation: `${fadeIn} 1s ease-out`,
            transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
            '&:hover': {
              transform: 'translateY(-5px)',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
            },
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              mb: 4,
            }}
          >
            <School
              sx={{
                fontSize: 40,
                color: theme.palette.primary.main,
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
              Rechercher une université
            </Typography>
          </Box>

          <Paper
            elevation={0}
            sx={{
              p: 3,
              mb: 4,
              background: alpha(theme.palette.primary.main, 0.05),
              borderRadius: 2,
            }}
          >
            <UniversityFilters
              selectedRegion={selectedRegion}
              selectedBacType={selectedBacType}
              minScore={minScore}
              onRegionChange={setSelectedRegion}
              onBacTypeChange={setSelectedBacType}
              onMinScoreChange={setMinScore}
            />
          </Paper>

          {error && <ErrorMessage message={error} />}

          <Box sx={{ mt: 3 }}>
            {filteredUniversities.map((university) => (
              <Box
                key={university.id}
                sx={{
                  mb: 2,
                  animation: `${fadeIn} 0.5s ease-out`,
                  '&:hover': {
                    transform: 'translateX(5px)',
                    transition: 'transform 0.2s ease-in-out',
                  },
                }}
              >
                <UniversityCard
                  university={university}
                  isAdmin={isAdmin()}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  effectiveScore={getEffectiveScore(university.region)}
                  showBonus={userData?.currentRegion === university.region}
                  selectedBacType={selectedBacType}
                />
              </Box>
            ))}
          </Box>

          {filteredUniversities.length === 0 && !error && (
            <Box
              sx={{
                textAlign: 'center',
                mt: 4,
                p: 4,
                borderRadius: 2,
                background: alpha(theme.palette.primary.main, 0.05),
              }}
            >
              <School sx={{ fontSize: 60, color: alpha(theme.palette.primary.main, 0.3), mb: 2 }} />
              <Typography variant="h6" sx={{ color: alpha(theme.palette.text.primary, 0.6) }}>
                Aucune université ne correspond à vos critères de recherche
              </Typography>
            </Box>
          )}
        </Paper>
      </Container>
    </Box>
  );
}; 