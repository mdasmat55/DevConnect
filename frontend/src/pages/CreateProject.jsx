import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Rocket } from "lucide-react";
import { Button, Card, Field, PageHeader } from "../components/ui";

export const CreateProject = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [techStack, setTechStack] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await api.post(
        "/projects",
        {
          title,
          description,
          githubUrl,
          liveUrl,
          techStack: techStack
            .split(",")
            .map((tech) => tech.trim())
        }
      );

      navigate("/profile");

    } catch (error) {
      console.log(error.response?.data);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Portfolio"
        title="Showcase your project"
        description="Share your best work and let other developers understand what you built, how it works, and where to find it."
        actions={
          <Button variant="secondary" onClick={() => navigate("/profile")}>
            <ArrowLeft size={17} /> Back
          </Button>
        }
      />

      <Card className="mx-auto max-w-3xl p-6">
        <form
          onSubmit={handleSubmit}
          className="grid gap-4"
        >
          <Field label="Project title">
            <input
              type="text"
              placeholder="DevConnect"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </Field>

          <Field label="Project description">
            <textarea
              rows="5"
              placeholder="Describe your project..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </Field>

          <div className="grid gap-4 md:grid-cols-2">
            <Field label="GitHub repository">
              <input
                type="url"
                placeholder="https://github.com/username/project"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
              />
            </Field>

            <Field label="Live demo">
              <input
                type="url"
                placeholder="https://yourproject.com"
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
              />
            </Field>
          </div>

          <Field label="Tech grid gap-4" hint="Separate each technology with a comma.">
            <input
              type="text"
              placeholder="eg:-  React, Node.js, Express, MongoDB, Tailwind CSS"
              value={techStack}
              onChange={(e) => setTechStack(e.target.value)}
            />
          </Field>

          <Button type="submit" size="lg" className="w-full">
            <Rocket size={18} /> Create Project
          </Button>

        </form>
      </Card>
    </div>
  );
};
