import React from 'react';
import {
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  SelectChangeEvent,
  Typography,
} from '@mui/material';
import { Region, BacType } from '../types';
import { REGIONS, BAC_TYPES } from '../config/constants';

interface UniversityFiltersProps {
  selectedRegion: Region | '';
  selectedBacType: BacType | '';
  minScore: number;
  onRegionChange: (value: Region | '') => void;
  onBacTypeChange: (value: BacType | '') => void;
  onMinScoreChange: (value: number) => void;
}

export const UniversityFilters = ({
  selectedRegion,
  selectedBacType,
  minScore,
  onRegionChange,
  onBacTypeChange,
  onMinScoreChange,
}: UniversityFiltersProps): JSX.Element => {
  const handleRegionChange = (event: SelectChangeEvent<string>) => {
    onRegionChange(event.target.value as Region | '');
  };

  const handleBacTypeChange = (event: SelectChangeEvent<string>) => {
    onBacTypeChange(event.target.value as BacType | '');
  };

  const handleMinScoreChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value === '' ? 0 : parseFloat(event.target.value);
    if (!isNaN(value)) {
      onMinScoreChange(value);
    }
  };

  // Calculate effective score with bonus if applicable
  const effectiveScore = minScore * (selectedRegion ? 1.07 : 1);

  return (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel id="region-label">Région d'étude</InputLabel>
          <Select
            labelId="region-label"
            value={selectedRegion}
            label="Région d'étude"
            onChange={handleRegionChange}
            MenuProps={{
              disableScrollLock: true,
              PaperProps: {
                style: {
                  maxHeight: 300
                }
              }
            }}
          >
            <MenuItem value="">Toutes les régions</MenuItem>
            {REGIONS.map((region) => (
              <MenuItem key={region} value={region}>
                {region}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel id="bac-type-label">Type de Bac</InputLabel>
          <Select
            labelId="bac-type-label"
            value={selectedBacType}
            label="Type de Bac"
            onChange={handleBacTypeChange}
            MenuProps={{
              disableScrollLock: true,
              PaperProps: {
                style: {
                  maxHeight: 300
                }
              }
            }}
          >
            <MenuItem value="">Tous les types</MenuItem>
            {BAC_TYPES.map((type) => (
              <MenuItem key={type} value={type}>
                {type}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Box sx={{ minWidth: 200 }}>
          <TextField
            fullWidth
            label="Score"
            type="number"
            value={minScore === 0 ? '' : minScore}
            onChange={handleMinScoreChange}
            placeholder="Entrez votre score"
            helperText={
              selectedRegion && minScore > 0
                ? `Score effectif avec bonus régional: ${effectiveScore.toFixed(2)}`
                : "Score"
            }
          />
        </Box>
      </Box>
    </Box>
  );
}; 