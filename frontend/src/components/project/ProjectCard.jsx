import {
  FaGithub,
  FaExternalLinkAlt,
  FaEdit,
  FaTrash,
} from "react-icons/fa";
import { Badge, Button, Card } from "../ui";

export const ProjectCard = ({
  project,
  onEdit,
  onDelete,
}) => {
  return (
    <Card className="group p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:shadow-[0_20px_40px_rgba(34,211,238,.08)]">
      <h2 className="text-xl font-extrabold text-white">
        {project.title}
      </h2>

      <p className="mt-3 leading-7 text-slate-500">
        {project.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.techStack?.map((tech) => (
          <Badge key={tech}>{tech}</Badge>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[34px] items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-sm font-bold text-slate-200 transition hover:border-cyan-300/50 hover:bg-cyan-300/10 hover:text-cyan-100"
          >
            <FaGithub />
            GitHub
          </a>
        )}

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[34px] items-center justify-center gap-2 rounded-lg border border-violet-400/80 bg-violet-500 px-3 py-1.5 text-sm font-bold text-white transition hover:bg-violet-400"
          >
            <FaExternalLinkAlt />
            Live Demo
          </a>
        )}

      </div>

      {(onEdit || onDelete) && (
      <div className="mt-6 flex justify-end gap-3 border-t border-white/8 pt-4">

        {onEdit && <Button
          onClick={onEdit}
          variant="secondary"
          size="sm"
        >
          <FaEdit />
          Edit
        </Button>}

        {onDelete && <Button
          onClick={onDelete}
          variant="danger"
          size="sm"
        >
          <FaTrash />
          Delete
        </Button>}

      </div>
      )}
    </Card>
  );
};
