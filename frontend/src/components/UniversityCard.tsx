import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Box,
  IconButton,
  Chip,
  Collapse,
  Button,
  useTheme,
  alpha,
  Paper,
  Tooltip,
  Divider,
} from '@mui/material';
import {
  Edit,
  Delete,
  School,
  LocationOn,
  Timer,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  EmojiEvents,
  Group,
  Calculate,
} from '@mui/icons-material';
import { University, BacType } from '../types/index';
import { useAuth } from '../contexts/AuthContext';

interface UniversityCardProps {
  university: University;
  isAdmin: boolean;
  onEdit?: (university: University) => void;
  onDelete?: (university: University) => void;
  effectiveScore?: number;
  showBonus?: boolean;
  selectedBacType?: BacType | '';
}

export const UniversityCard: React.FC<UniversityCardProps> = ({
  university,
  isAdmin,
  onEdit,
  onDelete,
  effectiveScore,
  showBonus,
  selectedBacType,
}) => {
  const { user } = useAuth();
  const theme = useTheme();
  const [expanded, setExpanded] = useState(false);

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  return (
    <Card 
      elevation={expanded ? 8 : 2}
      sx={{
        mb: 2,
        maxWidth: 800,
        mx: 'auto',
        borderRadius: 2,
        transition: 'all 0.3s ease-in-out',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
        },
      }}
    >
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <School 
                sx={{ 
                  color: theme.palette.primary.main,
                  fontSize: 28,
                }} 
              />
              <Typography 
                variant="h5" 
                component="h2"
                sx={{
                  fontWeight: 700,
                  background: 'linear-gradient(45deg, #1565C0, #64B5F6)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                {university.name}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
              <LocationOn sx={{ fontSize: 20 }} />
              <Typography variant="subtitle1">
                {university.region}
              </Typography>
            </Box>
            {showBonus && (
              <Box sx={{ mt: 2 }}>
                <Chip
                  icon={<EmojiEvents />}
                  label="+7% Bonus régional"
                  color="success"
                  variant="outlined"
                  sx={{ 
                    borderWidth: 2,
                    '& .MuiChip-icon': { color: 'inherit' }
                  }}
                />
                {effectiveScore && (
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      mt: 1,
                      color: theme.palette.success.main,
                      fontWeight: 500
                    }}
                  >
                    Score avec bonus: {effectiveScore.toFixed(2)}
                  </Typography>
                )}
              </Box>
            )}
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            {isAdmin && (
              <>
                <Tooltip title="Modifier">
                  <IconButton 
                    onClick={() => onEdit?.(university)}
                    sx={{
                      color: theme.palette.primary.main,
                      '&:hover': {
                        backgroundColor: alpha(theme.palette.primary.main, 0.1),
                      },
                    }}
                  >
                    <Edit />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Supprimer">
                  <IconButton 
                    onClick={() => onDelete?.(university)}
                    sx={{
                      color: theme.palette.error.main,
                      '&:hover': {
                        backgroundColor: alpha(theme.palette.error.main, 0.1),
                      },
                    }}
                  >
                    <Delete />
                  </IconButton>
                </Tooltip>
              </>
            )}
          </Box>
        </Box>

        <Button
          onClick={handleExpandClick}
          endIcon={expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
          sx={{
            width: '100%',
            justifyContent: 'space-between',
            color: theme.palette.primary.main,
            backgroundColor: alpha(theme.palette.primary.main, 0.05),
            borderRadius: 2,
            py: 1,
            px: 2,
            '&:hover': {
              backgroundColor: alpha(theme.palette.primary.main, 0.1),
            },
          }}
        >
          <Typography variant="subtitle1">
            {university.institutes?.length || 0} Institut(s)
          </Typography>
        </Button>

        <Collapse in={expanded} timeout="auto" unmountOnExit>
          <Box sx={{ mt: 2 }}>
            {university.institutes?.map((institute, index) => (
              <Paper
                key={institute.id}
                elevation={0}
                sx={{
                  p: 2,
                  mb: 2,
                  backgroundColor: alpha(theme.palette.primary.main, 0.02),
                  borderRadius: 2,
                  border: '1px solid',
                  borderColor: alpha(theme.palette.primary.main, 0.1),
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 2 }}>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, color: theme.palette.primary.main }}>
                      {institute.name}
                    </Typography>
                    <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                      Code: {institute.code}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Timer sx={{ color: theme.palette.primary.main, mb: 0.5 }} />
                      <Typography variant="caption" display="block" color="text.secondary">
                        {institute.duration}
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                  {institute.diploma}
                </Typography>

                <Divider sx={{ my: 2 }} />

                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, color: theme.palette.primary.main }}>
                  Conditions d'admission:
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {institute.requirements?.map((req, reqIndex) => (
                    <Box
                      key={reqIndex}
                      sx={{
                        p: 2,
                        borderRadius: 1,
                        backgroundColor: 'background.paper',
                        border: '1px solid',
                        borderColor: 'divider',
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <School sx={{ color: theme.palette.primary.main }} />
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          Bac {req.bacType}
                        </Typography>
                        {effectiveScore && selectedBacType && selectedBacType === req.bacType && (
                          <Chip
                            label={effectiveScore >= req.minScore ? "Éligible" : "Non éligible"}
                            color={effectiveScore >= req.minScore ? "success" : "error"}
                            size="small"
                            sx={{ ml: 'auto' }}
                          />
                        )}
                      </Box>

                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Calculate sx={{ fontSize: 20, color: theme.palette.info.main }} />
                          <Typography variant="body2">
                            Score min: {req.minScore}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Group sx={{ fontSize: 20, color: theme.palette.info.main }} />
                          <Typography variant="body2">
                            Capacité: {req.capacity} places
                          </Typography>
                        </Box>
                      </Box>

                      <Typography 
                        variant="caption" 
                        color="text.secondary" 
                        sx={{ 
                          display: 'block',
                          mt: 1,
                          fontStyle: 'italic'
                        }}
                      >
                        Formule: {req.calculationMethod}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Paper>
            ))}
          </Box>
        </Collapse>
      </CardContent>
    </Card>
  );
}; 