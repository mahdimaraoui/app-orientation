import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { University, Institute, Requirement, BacType, RequirementFormData } from '../types';

interface UniversityFormProps {
  open: boolean;
  university?: University;
  onSubmit: (data: any) => void;
  onClose: () => void;
}

const BAC_TYPES: BacType[] = [
  "Mathématiques",
  "Sciences expérimentales",
  "Économie et gestion",
  "Sciences techniques",
  "Lettres",
  "Sport",
  "Sciences informatiques",
  "Autre"
];

const emptyRequirement: RequirementFormData = {
  bacType: "Lettres",
  minScore: 0,
  capacity: 0,
  calculationMethod: ""
};

const emptyInstitute: Omit<Institute, 'id' | 'createdAt' | 'updatedAt' | 'universityId'> = {
  name: '',
  code: '',
  diploma: '',
  duration: '',
  requirements: [{ ...emptyRequirement }]
};

export const UniversityForm: React.FC<UniversityFormProps> = ({
  open,
  university,
  onSubmit,
  onClose,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    region: '',
    institutes: [{ ...emptyInstitute }]
  });

  useEffect(() => {
    if (university) {
      setFormData({
        name: university.name,
        region: university.region,
        institutes: university.institutes?.length ? university.institutes.map(inst => ({
          name: inst.name,
          code: inst.code,
          diploma: inst.diploma,
          duration: inst.duration,
          requirements: inst.requirements?.length ? inst.requirements.map(req => ({
            bacType: req.bacType,
            minScore: req.minScore,
            capacity: req.capacity,
            calculationMethod: req.calculationMethod
          })) : [{ ...emptyRequirement }]
        })) : [{ ...emptyInstitute }]
      });
    } else {
      setFormData({
        name: '',
        region: '',
        institutes: [{ ...emptyInstitute }]
      });
    }
  }, [university]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleInstituteChange = (index: number, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      institutes: prev.institutes.map((inst, i) =>
        i === index ? { ...inst, [field]: value } : inst
      )
    }));
  };

  const handleRequirementChange = (
    instituteIndex: number,
    requirementIndex: number,
    field: keyof Requirement,
    value: string | number
  ) => {
    setFormData(prev => ({
      ...prev,
      institutes: prev.institutes.map((inst, i) =>
        i === instituteIndex ? {
          ...inst,
          requirements: inst.requirements.map((req, j) =>
            j === requirementIndex ? { ...req, [field]: value } : req
          )
        } : inst
      )
    }));
  };

  const handleAddInstitute = () => {
    setFormData(prev => ({
      ...prev,
      institutes: [...prev.institutes, { ...emptyInstitute }]
    }));
  };

  const handleRemoveInstitute = (index: number) => {
    if (formData.institutes.length > 1) {
      setFormData(prev => ({
        ...prev,
        institutes: prev.institutes.filter((_, i) => i !== index)
      }));
    }
  };

  const handleAddRequirement = (instituteIndex: number) => {
    setFormData(prev => ({
      ...prev,
      institutes: prev.institutes.map((inst, i) =>
        i === instituteIndex ? {
          ...inst,
          requirements: [...inst.requirements, { ...emptyRequirement }]
        } : inst
      )
    }));
  };

  const handleRemoveRequirement = (instituteIndex: number, requirementIndex: number) => {
    if (formData.institutes[instituteIndex].requirements.length > 1) {
      setFormData(prev => ({
        ...prev,
        institutes: prev.institutes.map((inst, i) =>
          i === instituteIndex ? {
            ...inst,
            requirements: inst.requirements.filter((_, j) => j !== requirementIndex)
          } : inst
        )
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <form onSubmit={handleSubmit}>
        <DialogTitle>
          {university ? 'Modifier l\'université' : 'Ajouter une université'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
            <TextField
              label="Nom"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              fullWidth
            />
            <TextField
              label="Région"
              name="region"
              value={formData.region}
              onChange={handleChange}
              required
              fullWidth
            />

            <Typography variant="h6" gutterBottom>
              Instituts
            </Typography>

            {formData.institutes.map((institute, instituteIndex) => (
              <Box
                key={instituteIndex}
                sx={{
                  border: 1,
                  borderColor: 'divider',
                  borderRadius: 1,
                  p: 2,
                  mb: 2,
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <IconButton
                    onClick={() => handleRemoveInstitute(instituteIndex)}
                    color="error"
                    disabled={formData.institutes.length === 1}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Box>

                <TextField
                  label="Nom de l'institut"
                  value={institute.name}
                  onChange={(e) =>
                    handleInstituteChange(instituteIndex, 'name', e.target.value)
                  }
                  required
                  fullWidth
                  sx={{ mb: 2 }}
                />

                <TextField
                  label="Code"
                  value={institute.code}
                  onChange={(e) =>
                    handleInstituteChange(instituteIndex, 'code', e.target.value)
                  }
                  required
                  fullWidth
                  sx={{ mb: 2 }}
                />

                <TextField
                  label="Diplôme"
                  value={institute.diploma}
                  onChange={(e) =>
                    handleInstituteChange(instituteIndex, 'diploma', e.target.value)
                  }
                  required
                  fullWidth
                  sx={{ mb: 2 }}
                />

                <TextField
                  label="Durée"
                  value={institute.duration}
                  onChange={(e) =>
                    handleInstituteChange(instituteIndex, 'duration', e.target.value)
                  }
                  required
                  fullWidth
                  sx={{ mb: 2 }}
                />

                <Typography variant="subtitle1" gutterBottom>
                  Exigences Bac
                </Typography>

                {institute.requirements.map((requirement, reqIndex) => (
                  <Box
                    key={reqIndex}
                    sx={{
                      display: 'flex',
                      gap: 2,
                      mb: 2,
                      alignItems: 'center',
                    }}
                  >
                    <FormControl required sx={{ minWidth: 200 }}>
                      <InputLabel>Type de Bac</InputLabel>
                      <Select
                        value={requirement.bacType}
                        onChange={(e) =>
                          handleRequirementChange(
                            instituteIndex,
                            reqIndex,
                            'bacType',
                            e.target.value as BacType
                          )
                        }
                        label="Type de Bac"
                      >
                        {BAC_TYPES.map((type) => (
                          <MenuItem key={type} value={type}>
                            {type}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>

                    <TextField
                      label="Score Requis"
                      type="number"
                      value={requirement.minScore}
                      onChange={(e) =>
                        handleRequirementChange(
                          instituteIndex,
                          reqIndex,
                          'minScore',
                          parseFloat(e.target.value)
                        )
                      }
                      required
                    />
                    <TextField
                      label="Capacité"
                      type="number"
                      value={requirement.capacity}
                      onChange={(e) =>
                        handleRequirementChange(
                          instituteIndex,
                          reqIndex,
                          'capacity',
                          parseInt(e.target.value)
                        )
                      }
                      required
                    />
                    <TextField
                      label="Méthode de Calcul"
                      value={requirement.calculationMethod}
                      onChange={(e) =>
                        handleRequirementChange(
                          instituteIndex,
                          reqIndex,
                          'calculationMethod',
                          e.target.value
                        )
                      }
                      required
                    />
                    <IconButton
                      onClick={() =>
                        handleRemoveRequirement(instituteIndex, reqIndex)
                      }
                      color="error"
                      disabled={institute.requirements.length === 1}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                ))}

                <Button
                  onClick={() => handleAddRequirement(instituteIndex)}
                  variant="outlined"
                  size="small"
                >
                  Ajouter une exigence
                </Button>
              </Box>
            ))}

            <Button onClick={handleAddInstitute} variant="outlined">
              Ajouter un institut
            </Button>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Annuler</Button>
          <Button type="submit" variant="contained" color="primary">
            {university ? 'Modifier' : 'Ajouter'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}; 