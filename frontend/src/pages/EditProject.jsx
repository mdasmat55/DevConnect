import { useEffect, useState } from 'react';
import api from '../services/api';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { Button, Card, Field, PageHeader } from '../components/ui';

export const EditProject = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [techStack, setTechStack] = useState('');

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const response = await api.get('/projects/my-projects');

        const project = response.data.projects.find((p) => p._id === projectId);

        if (!project) return;

        setTitle(project.title);
        setDescription(project.description);
        setGithubUrl(project.githubUrl || '');
        setLiveUrl(project.liveUrl || '');
        setTechStack(project.techStack.join(', '));
      } catch (error) {
        console.log(error.response?.data);
      }
    };

    fetchProject();
  }, [projectId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/projects/${projectId}`, {
        title,
        description,
        githubUrl,
        liveUrl,
        techStack: techStack.split(',').map((tech) => tech.trim()),
      });

      navigate('/profile');
    } catch (error) {
      console.log(error.response?.data);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Portfolio"
        title="Edit project"
        description="Keep your project details sharp and useful for people visiting your profile."
        actions={
          <Button variant="secondary" onClick={() => navigate('/profile')}>
            <ArrowLeft size={17} /> Back
          </Button>
        }
      />

      <Card className="mx-auto max-w-3xl p-6">
        <form onSubmit={handleSubmit} className="grid gap-4">
          <Field label="Project title">
            <input
              type="text"
              placeholder="Project Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </Field>

          <Field label="Project description">
            <textarea
              placeholder="Project Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </Field>

          <div className="grid gap-4 md:grid-cols-2">
            <Field label="GitHub URL">
              <input
                type="url"
                placeholder="GitHub URL"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
              />
            </Field>

            <Field label="Live URL">
              <input
                type="url"
                placeholder="Live URL"
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
              />
            </Field>
          </div>

          <Field label="Tech grid gap-4" hint="Separate each technology with a comma.">
            <input
              type="text"
              placeholder="Tech Stack"
              value={techStack}
              onChange={(e) => setTechStack(e.target.value)}
            />
          </Field>

          <Button type="submit" size="lg" className="w-full">
            <Save size={18} /> Update Project
          </Button>
        </form>
      </Card>
    </div>
  );
};
