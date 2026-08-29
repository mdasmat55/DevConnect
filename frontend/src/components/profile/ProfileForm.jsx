// components/profile/ProfileForm.jsx
import { useRef, useState } from 'react';
import { Camera, Save } from 'lucide-react';
import { Alert, Button, Card, Field } from '../ui';
import { ProfileAvatar } from './ProfileAvatar';
import { SocialLinksSection } from './SocialLinksSection';

export const ProfileForm = ({ initialValues = {}, onSubmit, submitLabel = 'Save', error }) => {
  const [location, setLocation] = useState(initialValues.location || '');
  const [currentPosition, setCurrentPosition] = useState(initialValues.currentPosition || '');
  const [profileImage, setProfileImage] = useState(null);
  const [coverImage, setCoverImage] = useState(null);
  const [headline, setHeadline] = useState(initialValues.headline || '');
  const [bio, setBio] = useState(initialValues.bio || '');
  const [skills, setSkills] = useState(initialValues.skills || '');
  const [github, setGithub] = useState(initialValues.github || '');
  const [linkedin, setLinkedin] = useState(initialValues.linkedin || '');
  const [portfolio, setPortfolio] = useState(initialValues.portfolio || '');
  const [leetcode, setLeetcode] = useState(initialValues.leetcode || '');
  const [codeforces, setCodeforces] = useState(initialValues.codeforces || '');

  const fileInputRef = useRef(null);
  const coverInputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      headline,
      bio,
      skills,
      location,
      currentPosition,
      profileImage,
      coverImage,
      socialLinks: { github, linkedin, portfolio, leetcode, codeforces },
    });
  };

  const coverPreview = coverImage
    ? URL.createObjectURL(coverImage)
    : initialValues.coverImage || null;

  const avatarPreview = profileImage
    ? URL.createObjectURL(profileImage)
    : initialValues.avatar || '';

  return (
    <Card className="mx-auto max-w-4xl overflow-hidden">
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={(e) => setProfileImage(e.target.files?.[0] || null)}
        className="hidden"
      />
      <input
        type="file"
        accept="image/*"
        ref={coverInputRef}
        onChange={(e) => setCoverImage(e.target.files?.[0] || null)}
        className="hidden"
      />

      <div className="h-48 md:h-60 overflow-hidden bg-slate-800 relative">
        {coverPreview ? (
          <img src={coverPreview} alt="Cover preview" className="h-full w-full object-cover" />
        ) : (
          <div className="h-full w-full bg-[linear-gradient(135deg,rgba(139,92,246,.5),rgba(15,23,42,.9)_55%,rgba(34,211,238,.22))]" />
        )}
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="absolute bottom-4 right-4 bg-slate-900/95"
          onClick={() => coverInputRef.current.click()}
        >
          <Camera size={16} /> Cover photo
        </Button>
      </div>

      <div className="px-6 pb-6">
        <button
          type="button"
          className="relative block"
          onClick={() => fileInputRef.current.click()}
        >
          <ProfileAvatar
            src={avatarPreview}
            name="Developer"
            size="xl"
            className="-mt-16 border-5 border-white"
          />
          <span className="absolute bottom-2 right-2 flex h-10 w-10 items-center justify-center rounded-full border-4 border-white bg-[#0a66c2] text-white shadow-lg">
            <Camera size={16} />
          </span>
        </button>
      </div>

      <div className="px-6 pb-6">
        {error && <Alert>{error}</Alert>}

        <form onSubmit={handleSubmit} className="grid gap-4 mt-6">
          <section className="grid gap-4 border-t border-black/8 pt-5 first:border-t-0 first:pt-0">
            <h2>Basic information</h2>
            <div className="grid gap-4">
              <Field label="Headline">
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  placeholder="MERN Stack Developer | Open Source Enthusiast"
                />
              </Field>

              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Current position">
                  <input
                    type="text"
                    value={currentPosition}
                    onChange={(e) => setCurrentPosition(e.target.value)}
                    placeholder="MCA, NIT Jamshedpur | Software Engineer"
                  />
                </Field>
                <Field label="Location">
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Jamshedpur, Jharkhand"
                  />
                </Field>
              </div>

              <Field label="Bio">
                <textarea
                  rows="4"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell everyone about yourself..."
                />
              </Field>

              <Field label="Skills" hint="Separate each skill with a comma.">
                <input
                  type="text"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  placeholder="React, Node.js, MongoDB, Docker"
                />
              </Field>
            </div>
          </section>

          <SocialLinksSection
            values={{ github, linkedin, portfolio, leetcode, codeforces }}
            onChange={(key, value) => {
              const setters = {
                github: setGithub,
                linkedin: setLinkedin,
                portfolio: setPortfolio,
                leetcode: setLeetcode,
                codeforces: setCodeforces,
              };
              setters[key](value);
            }}
          />

          <Button type="submit" size="lg" className="w-full">
            <Save size={18} /> {submitLabel}
          </Button>
        </form>
      </div>
    </Card>
  );
};
