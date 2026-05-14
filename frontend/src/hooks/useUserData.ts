import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Region, BacType } from '../types';

interface UserData {
  bacType?: BacType;
  score?: string;
  currentRegion?: Region;
  preferredRegion?: Region;
}

export const useUserData = () => {
  const { user } = useAuth();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUserData = async () => {
      if (!user) {
        setUserData(null);
        setLoading(false);
        return;
      }

      try {
        // Here you would typically fetch user data from your backend
        // For now, we'll use localStorage as a temporary solution
        const savedData = localStorage.getItem(`userData_${user.id}`);
        if (savedData) {
          setUserData(JSON.parse(savedData));
        }
      } catch (err) {
        setError('Failed to fetch user data');
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [user]);

  const updateUserData = async (newData: Partial<UserData>) => {
    if (!user) return;

    try {
      const updatedData = { ...userData, ...newData };
      // Here you would typically update the backend
      // For now, we'll use localStorage
      localStorage.setItem(`userData_${user.id}`, JSON.stringify(updatedData));
      setUserData(updatedData);
    } catch (err) {
      setError('Failed to update user data');
    }
  };

  return { userData, loading, error, updateUserData };
}; 