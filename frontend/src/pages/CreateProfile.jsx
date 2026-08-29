import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { PageHeader } from '../components/ui';
import { ProfileForm } from '../components/profile/ProfileForm';
import { useState } from 'react';

export const CreateProfile = () => {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleSubmit = async (values) => {
    try {
      const formData = new FormData();
      formData.append('headline', values.headline);
      formData.append('bio', values.bio);
      formData.append(
        'skills',
        JSON.stringify(
          values.skills
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        )
      );
      formData.append('socialLinks', JSON.stringify(values.socialLinks));
      formData.append('location', values.location);
      formData.append('currentPosition', values.currentPosition);
      if (values.profileImage) formData.append('avatar', values.profileImage);
      if (values.coverImage) formData.append('coverImage', values.coverImage);

      await api.post('/profile', formData);
      navigate('/');
    } catch (error) {
      setError(error.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Profile setup"
        title="Complete your profile"
        description="Add the essentials people need to understand who you are and what you build."
      />
      <ProfileForm onSubmit={handleSubmit} submitLabel="Complete profile" error={error} />
    </div>
  );
};
