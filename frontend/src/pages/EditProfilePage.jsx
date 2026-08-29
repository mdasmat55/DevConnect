// pages/EditProfilePage.jsx
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { ArrowLeft } from 'lucide-react';
import { Button, PageHeader } from '../components/ui';
import { ProfileForm } from '../components/profile/ProfileForm';
import { normalizeSkills } from '../utils/skills';

export const EditProfilePage = () => {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [initialValues, setInitialValues] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get('/profile/me');
        const profile = response.data.profile;

        setInitialValues({
          headline: profile.headline || '',
          bio: profile.bio || '',
          skills: normalizeSkills(profile.skills).join(', '),
          location: profile.location || '',
          currentPosition: profile.currentPosition || '',
          avatar: profile.avatar || '',
          coverImage: profile.coverImage || '',
          github: profile.socialLinks?.github || '',
          linkedin: profile.socialLinks?.linkedin || '',
          portfolio: profile.socialLinks?.portfolio || '',
          leetcode: profile.socialLinks?.leetcode || '',
          codeforces: profile.socialLinks?.codeforces || '',
        });
      } catch (err) {
        console.log(err.response?.data);
        setError(err.response?.data?.message || 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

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

      await api.put('/profile', formData);
      navigate('/profile');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Profile settings"
        title="Edit profile"
        description="Make your profile clear, current, and easy to understand at a glance."
        actions={
          <Button variant="secondary" onClick={() => navigate('/profile')}>
            <ArrowLeft size={17} /> Back
          </Button>
        }
      />

      {loading ? (
        <p className="text-center text-slate-400 py-10">Loading profile...</p>
      ) : (
        <ProfileForm
          initialValues={initialValues}
          onSubmit={handleSubmit}
          submitLabel="Save changes"
          error={error}
        />
      )}
    </div>
  );
};
