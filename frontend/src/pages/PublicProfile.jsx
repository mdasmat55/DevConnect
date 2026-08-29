import { useCallback, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { getCurrentUserId } from '../utils/auth';
import { Briefcase, MapPin, UserPlus } from 'lucide-react';
import { Badge, Button, Card, EmptyState, PageHeader } from '../components/ui';
import { ProjectCard } from '../components/project/ProjectCard';
import { ProfileAvatar } from '../components/profile/ProfileAvatar';
import { normalizeSkills } from '../utils/skills';

export const PublicProfile = () => {
  const { userId } = useParams();

  const navigate = useNavigate();

  const loggedInUser = getCurrentUserId();

  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [connectionStatus, setConnectionStatus] = useState(null);

  const fetchConnectionsStatus = useCallback(async () => {
    try {
      const response = await api.get(`/connections/status/${userId}`);

      setConnectionStatus(response.data);
    } catch (error) {
      console.log(error.response?.data);
    }
  }, [userId]);

  useEffect(() => {
    if (loggedInUser === userId) {
      navigate('/profile');
      return;
    }

    const fetchProfile = async () => {
      try {
        const response = await api.get(`/profile/user/${userId}`);

        setProfile(response.data.profile);
      } catch (error) {
        console.log(error.response?.data);
      }
    };

    const fetchProjects = async () => {
      try {
        const response = await api.get(`/projects/user/${userId}`);

        setProjects(response.data.projects);
      } catch (error) {
        console.log(error.response?.data);
      }
    };

    fetchConnectionsStatus();
    fetchProfile();
    fetchProjects();
  }, [fetchConnectionsStatus, loggedInUser, navigate, userId]);

  const handleConnect = async () => {
    try {
      const response = await api.post(`/connections/request/${userId}`, {});

      await fetchConnectionsStatus();

      alert(response.data.message);
    } catch (error) {
      console.log(error);
      console.log(error.response);
      console.log(error.response?.data);

      alert(error.response?.data?.message || 'Something went wrong');
    }
  };

  const handleAccept = async () => {
    try {
      const response = await api.put(`/connections/accept/${connectionStatus.connectionId}`, {});

      alert(response.data.message);

      fetchConnectionsStatus();
    } catch (error) {
      console.log(error.response?.data);
      alert(error.response?.data?.message || 'Something went wrong');
    }
  };

  const handleReject = async () => {
    try {
      const response = await api.put(`/connections/reject/${connectionStatus.connectionId}`, {});

      alert(response.data.message);

      fetchConnectionsStatus();
    } catch (error) {
      console.log(error.response?.data);
      alert(error.response?.data?.message || 'Something went wrong');
    }
  };

  if (!profile) {
    return <EmptyState title="Loading profile" description="Opening this developer profile." />;
  }

  const skills = normalizeSkills(profile.skills);

  return (
    <div>
      <PageHeader
        eyebrow="Developer profile"
        title={profile.user.username}
        description={profile.headline}
        actions={
          <>
            {connectionStatus?.status === 'none' && (
              <Button onClick={handleConnect}>
                <UserPlus size={17} /> Connect
              </Button>
            )}
            {connectionStatus?.status === 'pending' && connectionStatus?.direction === 'sent' && (
              <Button disabled variant="secondary">
                Request sent
              </Button>
            )}
            {connectionStatus?.status === 'pending' &&
              connectionStatus?.direction === 'received' && (
                <>
                  <Button variant="success" onClick={handleAccept}>
                    Accept
                  </Button>
                  <Button variant="danger" onClick={handleReject}>
                    Reject
                  </Button>
                </>
              )}
            {connectionStatus?.status === 'accepted' && (
              <Button disabled variant="secondary">
                Connected
              </Button>
            )}
          </>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_330px]">
        <div className="grid gap-4">
          <Card className="overflow-hidden">
            <div className=" overflow-hidden bg-slate-800 h-[clamp(150px,22vw,240px)]">
              {profile.coverImage ? (
                <img src={profile.coverImage} alt={`${profile.user.username} cover`} />
              ) : (
                <div className="h-full w-full bg-[linear-gradient(135deg,rgba(139,92,246,.5),rgba(15,23,42,.9)_55%,rgba(34,211,238,.22))]" />
              )}
            </div>
            <div className="px-6 pb-6">
              <ProfileAvatar
                src={profile.avatar}
                name={profile.user.username}
                size="xl"
                className="-mt-16 border-5 border-white"
              />
              <div className="mt-3">
                <p className="leading-7 text-slate-500">{profile.bio || 'No bio added yet.'}</p>
                <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-500">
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
            </div>
          </Card>

          <section className="grid gap-4">
            <h2 className="text-xl font-black text-white">Projects</h2>
            {projects.length === 0 ? (
              <EmptyState
                title="No projects found"
                description="This developer has not shared projects yet."
              />
            ) : (
              projects.map((project) => <ProjectCard key={project._id} project={project} />)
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
        </aside>
      </div>
    </div>
  );
};
