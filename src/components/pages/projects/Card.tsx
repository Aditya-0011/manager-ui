import { memo } from "react";

import ReactMarkdown from "react-markdown";

import { Globe } from "lucide-react";

import { Github } from "@/lib/brand-icons";

import {
  type Project,
  type ProjectUpdateRequest,
  type DeleteRequest,
  type Technology,
} from "@/lib/objects";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { IconTooltip } from "@/components/IconTooltip";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";

import { Form } from "@/components/pages/projects/Form";

import { UpdatedOn } from "@/components/pages/UpdatedOn";
import { Delete } from "@/components/pages/Delete";

type CardProps = {
  project: Project;
  technologies: Technology[];
  isUpdatingProject: boolean;
  isDeletingProject: boolean;
  updateProjectAsync: (req: ProjectUpdateRequest) => Promise<boolean>;
  onDeleteProject: (req: DeleteRequest) => void;
};

const ProjectCard = memo(
  ({
    project,
    technologies,
    isUpdatingProject,
    isDeletingProject,
    updateProjectAsync,
    onDeleteProject,
  }: CardProps) => {
    return (
      <Card className="group bg-muted/5 hover:bg-muted/50 mb-4 break-inside-avoid ring ring-white/10 backdrop-blur transition-colors contain-content hover:ring-white/30">
        <div className="flex h-auto w-full overflow-hidden rounded-t-lg border-b">
          <div className="bg-muted/10 flex size-56 flex-1 items-center justify-center p-6 transition-colors group-hover:bg-white/10">
            <img
              src={project.image_url}
              alt={project.name}
              width={224}
              height={224}
              loading="lazy"
              decoding="async"
              className="size-56 object-contain transition-transform duration-300 group-hover:scale-110"
            />
          </div>
        </div>
        <CardContent className="flex flex-1 flex-col justify-between gap-2 p-4 pb-2">
          <div className="flex items-start justify-between gap-2">
            <h2
              className={`my-1 min-w-0 text-lg leading-tight font-semibold tracking-tight wrap-anywhere ${
                project.featured ? "text-amber-500" : ""
              }`}
            >
              {project.name}
            </h2>
            <div className="flex items-center justify-between gap-1">
              {project.github_url && (
                <IconTooltip label="Open Repository">
                  <Button
                    variant="link"
                    size="icon-sm"
                    className="hover:text-blue-600"
                    aria-label={`GitHub repository: ${project.name}`}
                    nativeButton={false}
                    render={
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    <Github aria-hidden="true" />
                  </Button>
                </IconTooltip>
              )}
              {project.project_url && (
                <IconTooltip label="Open Live Site">
                  <Button
                    variant="link"
                    size="icon-sm"
                    className="hover:text-blue-600"
                    aria-label={`Live project: ${project.name}`}
                    nativeButton={false}
                    render={
                      <a
                        href={project.project_url}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    <Globe aria-hidden="true" />
                  </Button>
                </IconTooltip>
              )}
            </div>
          </div>
          <div className="relative">
            <div className="prose prose-invert prose-headings:font-mono my-2 rounded-md bg-transparent! font-mono wrap-anywhere text-inherit!">
              <ReactMarkdown
                components={{
                  ul: ({ className, ...props }) => (
                    <ul className={`list-disc ${className ?? ""}`} {...props} />
                  ),
                  ol: ({ className, ...props }) => (
                    <ol
                      className={`list-decimal ${className ?? ""}`}
                      {...props}
                    />
                  ),
                  a: ({ children, className, href, title, target, rel }) => (
                    <a
                      className={`underline decoration-emerald-500 underline-offset-2 hover:text-emerald-500 hover:no-underline hover:decoration-white ${className ?? ""}`}
                      href={href}
                      title={title}
                      target={target}
                      rel={rel}
                    >
                      {children}
                    </a>
                  ),
                }}
              >
                {project.description}
              </ReactMarkdown>
            </div>
          </div>
          {project.technologies && project.technologies.length > 0 && (
            <>
              <Separator />
              <TooltipProvider>
                <ul
                  role="list"
                  className="flex flex-wrap items-center justify-evenly gap-4"
                >
                  {[...project.technologies]
                    .sort((a, b) =>
                      a.name.localeCompare(b.name, "en", {
                        sensitivity: "accent",
                      }),
                    )
                    .map((tech) => (
                      <li key={`${project.id}-${tech.id}`} className="size-6">
                        <Tooltip>
                          <TooltipTrigger className="flex size-full items-center justify-center p-0">
                            <img
                              key={`${tech.image_url}|${tech.fallback_image_url}`}
                              src={tech.image_url}
                              onError={(event) => {
                                const img = event.currentTarget;
                                const fallback = tech.fallback_image_url;
                                if (img.dataset.fallback || !fallback) {
                                  img.style.visibility = "hidden";
                                  return;
                                }
                                img.dataset.fallback = "1";
                                img.src = fallback;
                              }}
                              alt={tech.name}
                              width={24}
                              height={24}
                              loading="lazy"
                              decoding="async"
                              className="size-full object-contain"
                            />
                          </TooltipTrigger>
                          <TooltipContent className="bg-cyan-500/10 text-cyan-400 ring ring-cyan-500 backdrop-blur-sm [&>[data-side]]:bg-cyan-500 [&>[data-side]]:fill-cyan-500 [&>[data-side=top]]:translate-y-[calc(-50%+0.5px)] [&>[data-side=bottom]]:translate-y-[calc(-50%-4.5px)]">
                            {tech.name}
                          </TooltipContent>
                        </Tooltip>
                      </li>
                    ))}
                </ul>
              </TooltipProvider>
            </>
          )}
        </CardContent>
        <CardFooter className="bg-muted/5 flex items-center justify-between border-t p-3">
          <UpdatedOn value={project.updated_at} />
          <div className="flex items-center gap-1 pointer-coarse:gap-2">
            <Form
              technologies={technologies}
              project={project}
              isUpdatingProject={isUpdatingProject}
              submitProject={updateProjectAsync}
            />
            <Delete
              id={project.id}
              description="This action cannot be undone. This will delete the project"
              name={project.name}
              isDeleting={isDeletingProject}
              onDelete={onDeleteProject}
            />
          </div>
        </CardFooter>
      </Card>
    );
  },
);

ProjectCard.displayName = "ProjectCard";

export { ProjectCard };
