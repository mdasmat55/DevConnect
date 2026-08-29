import { useEffect, useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';
import { ProjectCard } from '../components/project/ProjectCard';
import { Briefcase, MapPin, Settings } from 'lucide-react';
import { Badge, Button, Card, EmptyState, PageHeader } from '../components/ui';
import { ProfileAvatar } from '../components/profile/ProfileAvatar';
import { normalizeSkills } from '../utils/skills';

export const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get('/profile/me');

        setProfile(response.data.profile);
      } catch (error) {
        console.log(error.response?.data);
      }
    };

    const fetchProjects = async () => {
      try {
        const response = await api.get('/projects/my-projects');

        setProjects(response.data.projects);
      } catch (error) {
        console.log(error.response?.data);
      }
    };
    fetchProfile();
    fetchProjects();
  }, []);

  if (!profile) {
    return (
      <EmptyState title="Loading profile" description="Getting your developer profile ready." />
    );
  }

  const skills = normalizeSkills(profile.skills);

  return (
    <div>
      <PageHeader
        eyebrow="Your profile"
        title={profile.user.username}
        description={
          profile.headline || 'Complete your headline so people instantly understand what you do.'
        }
        actions={
          <Button variant="secondary" onClick={() => navigate('/edit-profile')}>
            <Settings size={17} /> Edit profile
          </Button>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_330px]">
        <div className="grid gap-4">
          <Card className="overflow-hidden">
            <div className="h-[clamp(150px,22vw,240px)] overflow-hidden bg-slate-800 relative z-0">
              {profile.coverImage ? (
                <img
                  src={profile.coverImage}
                  alt={`${profile.user.username} cover`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full bg-[linear-gradient(135deg,rgba(139,92,246,.5),rgba(15,23,42,.9)_55%,rgba(34,211,238,.22))]" />
              )}
            </div>
            <div className="px-6 pb-6 relative z-10">
              <ProfileAvatar
                src={profile.avatar}
                name={profile.user.username}
                size="xl"
                className="-mt-16 border-5 border-white"
              />

              <h2 className="text-2xl font-black text-white">{profile.user.username}</h2>
              <p className="mt-3 leading-7 text-slate-500">{profile.bio || 'No bio added yet.'}</p>

              <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-500">
                {profile.currentPosition && (
                  <span className="inline-flex items-center gap-2">
                    <Briefcase size={16} />
                    {profile.currentPosition}
                  </span>
                )}
                {profile.location && (
                  <span className="inline-flex items-center gap-2">
                    <MapPin size={16} />
                    {profile.location}
                  </span>
                )}
              </div>
            </div>
          </Card>

          <section>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xl font-black text-white">Projects</h2>
              <Button variant="ghost" size="sm" onClick={() => navigate('/create-project')}>
                Add project
              </Button>
            </div>

            {projects.length === 0 ? (
              <EmptyState
                title="No projects yet"
                description="Showcase your best work so visitors can understand your craft."
              />
            ) : (
              <div className="grid gap-4">
                {projects.map((project) => (
                  <ProjectCard
                    key={project._id}
                    project={project}
                    onEdit={() => navigate(`/edit-project/${project._id}`)}
                    onDelete={() => {
                      console.log('Delete', project._id);
                    }}
                  />
                ))}
              </div>
            )}
          </section>
        </div>

        <aside className="grid gap-4">
          <Card className="p-5">
            <h2 className="text-lg font-black text-white">Skills</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {skills.length ? (
                skills.map((skill) => <Badge key={skill}>{skill}</Badge>)
              ) : (
                <p className="text-sm text-slate-500">No skills added yet.</p>
              )}
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="text-lg font-black text-white">Links</h2>
            <div className="mt-4 grid gap-2 text-sm text-slate-500">
              {Object.entries(profile.socialLinks || {}).map(([label, value]) =>
                value ? (
                  <a
                    key={label}
                    className="rounded-lg border border-white/10 p-3 font-semibold hover:bg-slate-950/60"
                    href={value}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {label}
                  </a>
                ) : null
              )}
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
};
