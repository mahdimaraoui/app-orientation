import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Paper,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { SuccessMessage } from '../components/SuccessMessage';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { UniversityForm } from '../components/UniversityForm';
import { CustomTabPanel as TabPanel } from '../components/TabPanel';
import { University, UniversityFormData, User } from '../types';
import * as api from '../services/api';

export const AdminDashboard: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const [universities, setUniversities] = useState<University[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [confirmDialog, setConfirmDialog] = useState({
    open: false,
    title: '',
    message: '',
    type: '' as 'user' | 'university',
    id: 0,
  });
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedUniversity, setSelectedUniversity] = useState<University | undefined>(undefined);
  const [userDialogOpen, setUserDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | undefined>(undefined);
  const [userFormData, setUserFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    isAdmin: false,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersData, universitiesData] = await Promise.all([
          api.getUsers(),
          api.getUniversities(),
        ]);
        setUsers(usersData);
        setUniversities(universitiesData);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Erreur lors du chargement des données');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleDeleteClick = (type: 'user' | 'university', id: number) => {
    const isUser = type === 'user';
    setConfirmDialog({
      open: true,
      title: `Confirmer la suppression`,
      message: `Êtes-vous sûr de vouloir supprimer ${isUser ? 'cet utilisateur' : 'cette université'} ?`,
      type,
      id,
    });
  };

  const handleConfirmDelete = async () => {
    const { type, id } = confirmDialog;
    try {
      if (type === 'user') {
        await api.deleteUser(id);
        setUsers((prev) => prev.filter((user) => user.id !== id));
        setSuccess('Utilisateur supprimé avec succès');
      } else {
        await api.deleteUniversity(id);
        setUniversities((prev) => prev.filter((univ) => univ.id !== id));
        setSuccess('Université supprimée avec succès');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors de la suppression');
    } finally {
      setConfirmDialog((prev) => ({ ...prev, open: false }));
    }
  };

  const handleCancelDelete = () => {
    setConfirmDialog((prev) => ({ ...prev, open: false }));
  };

  const handleAddUniversity = () => {
    setSelectedUniversity(undefined);
    setOpenDialog(true);
  };

  const handleEditUniversity = (university: University) => {
    setSelectedUniversity(university);
    setOpenDialog(true);
  };

  const handleUniversitySubmit = async (data: UniversityFormData) => {
    try {
      if (selectedUniversity) {
        const updatedUniversity = await api.updateUniversity(selectedUniversity.id, data);
        setUniversities((prev) =>
          prev.map((univ) => (univ.id === updatedUniversity.id ? updatedUniversity : univ))
        );
        setSuccess('Université mise à jour avec succès');
      } else {
        const newUniversity = await api.createUniversity(data);
        setUniversities((prev) => [...prev, newUniversity]);
        setSuccess('Université ajoutée avec succès');
      }
      setOpenDialog(false);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors de la sauvegarde de l\'université');
    }
  };

  const handleAddUser = () => {
    setSelectedUser(undefined);
    setUserFormData({
      fullName: '',
      email: '',
      password: '',
      isAdmin: false,
    });
    setUserDialogOpen(true);
  };

  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setUserFormData({
      fullName: user.fullName,
      email: user.email,
      password: '',
      isAdmin: user.isAdmin,
    });
    setUserDialogOpen(true);
  };

  const handleUserSubmit = async () => {
    try {
      if (selectedUser) {
        const updatedUser = await api.updateUser(selectedUser.id, {
          fullName: userFormData.fullName,
          email: userFormData.email,
          ...(userFormData.password && { password: userFormData.password }),
          isAdmin: userFormData.isAdmin,
        });
        setUsers((prev) =>
          prev.map((user) => (user.id === updatedUser.id ? updatedUser : user))
        );
        setSuccess('Utilisateur mis à jour avec succès');
      } else {
        const newUser = await api.createUser(userFormData);
        setUsers((prev) => [...prev, newUser]);
        setSuccess('Utilisateur ajouté avec succès');
      }
      setUserDialogOpen(false);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors de la sauvegarde de l\'utilisateur');
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ width: '100%', mt: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Admin Dashboard
        </Typography>

        {error && <ErrorMessage message={error} />}
        {success && <SuccessMessage message={success} />}

        <Paper sx={{ width: '100%', mb: 2 }}>
          <Tabs value={tabValue} onChange={handleTabChange}>
            <Tab label="Universities" />
            <Tab label="Users" />
          </Tabs>

          <TabPanel value={tabValue} index={0}>
            <Box sx={{ mb: 2 }}>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleAddUniversity}
              >
                Add University
              </Button>
            </Box>

            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Region</TableCell>
                    <TableCell>Institutes</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {universities.map((university) => (
                    <TableRow key={university.id}>
                      <TableCell>{university.name}</TableCell>
                      <TableCell>{university.region}</TableCell>
                      <TableCell>{university.institutes?.length || 0}</TableCell>
                      <TableCell>
                        <IconButton onClick={() => handleEditUniversity(university)}>
                          <EditIcon />
                        </IconButton>
                        <IconButton onClick={() => handleDeleteClick('university', university.id)}>
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            <Box sx={{ mb: 2 }}>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleAddUser}
              >
                Add User
              </Button>
            </Box>

            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Role</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>{user.fullName}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>{user.isAdmin ? 'Admin' : 'User'}</TableCell>
                      <TableCell>
                        <IconButton onClick={() => handleEditUser(user)}>
                          <EditIcon />
                        </IconButton>
                        <IconButton onClick={() => handleDeleteClick('user', user.id)}>
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </TabPanel>
        </Paper>

        <ConfirmDialog
          open={confirmDialog.open}
          title={confirmDialog.title}
          message={confirmDialog.message}
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />

        <UniversityForm
          open={openDialog}
          university={selectedUniversity}
          onSubmit={handleUniversitySubmit}
          onClose={() => setOpenDialog(false)}
        />

        <Dialog open={userDialogOpen} onClose={() => setUserDialogOpen(false)}>
          <DialogTitle>
            {selectedUser ? 'Edit User' : 'Add User'}
          </DialogTitle>
          <DialogContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
              <TextField
                label="Full Name"
                value={userFormData.fullName}
                onChange={(e) => setUserFormData((prev) => ({ ...prev, fullName: e.target.value }))}
                fullWidth
              />
              <TextField
                label="Email"
                type="email"
                value={userFormData.email}
                onChange={(e) => setUserFormData((prev) => ({ ...prev, email: e.target.value }))}
                fullWidth
              />
              {!selectedUser && (
                <TextField
                  label="Password"
                  type="password"
                  value={userFormData.password}
                  onChange={(e) => setUserFormData((prev) => ({ ...prev, password: e.target.value }))}
                  fullWidth
                />
              )}
              <FormControl fullWidth>
                <InputLabel>Role</InputLabel>
                <Select
                  value={userFormData.isAdmin}
                  onChange={(e) => setUserFormData((prev) => ({ ...prev, isAdmin: e.target.value === 'true' }))}
                  label="Role"
                >
                  <MenuItem value="false">User</MenuItem>
                  <MenuItem value="true">Admin</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setUserDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleUserSubmit} variant="contained">
              {selectedUser ? 'Update' : 'Add'}
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Container>
  );
}; 