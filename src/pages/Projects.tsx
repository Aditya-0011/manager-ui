import { toast } from "sonner";

import { isNotFoundError, useDataQuery, useDataMutation } from "@/api/handler";

import {
  type DeleteRequest,
  type SimpleResponse,
  type GetTechnologiesResponse,
  type GetProjectsResponse,
  type ProjectCreateRequest,
  type ProjectUpdateRequest,
} from "@/lib/objects";

import { Form } from "@/components/pages/projects/Form";
import { List } from "@/components/pages/projects/List";

import { Error } from "@/components/Error";
import { CardGridSkeleton } from "@/components/pages/CardGridSkeleton";
import { PageHeader } from "@/components/pages/PageHeader";

const SUBTITLE = "Sky's the limit!";

export default function Projects() {
  const {
    data: technologies,
    isLoading: isLoadingTechnologies,
    error: technologiesError,
    refetch: refetchTechnologies,
  } = useDataQuery<null, GetTechnologiesResponse>(
    "manager",
    ["technologies"],
    "/technology/list",
    false,
  );

  const {
    data: projects,
    isLoading: isLoadingProjects,
    error: projectsError,
    refetch: refetchProjects,
  } = useDataQuery<null, GetProjectsResponse>(
    "manager",
    ["projects"],
    "/project/list",
    false,
  );

  const { submit: createProjectAsync, isPending: isCreatingProject } =
    useDataMutation<ProjectCreateRequest, SimpleResponse>(
      "manager",
      "/project/add",
      false,
      {
        invalidateKey: [["projects"]],
        onSuccess: (data) => {
          toast.success(data.message);
        },
      },
    );

  const { submit: updateProjectAsync, isPending: isUpdatingProject } =
    useDataMutation<ProjectUpdateRequest, SimpleResponse>(
      "manager",
      "/project/edit",
      false,
      {
        invalidateKey: [["projects"]],
        onSuccess: (data) => {
          toast.success(data.message);
        },
      },
    );

  const { mutate: deleteProject, isPending: isDeletingProject } =
    useDataMutation<DeleteRequest, SimpleResponse>(
      "manager",
      "/project/delete",
      false,
      {
        invalidateKey: [["projects"]],
        onSuccess: (data) => {
          toast.success(data.message);
        },
      },
    );

  if (isLoadingTechnologies || isLoadingProjects) {
    return (
      <CardGridSkeleton title="Projects" subtitle={SUBTITLE} label="projects" />
    );
  }
  const isTechnologiesEmpty = isNotFoundError(technologiesError);
  const isProjectsEmpty = isNotFoundError(projectsError);

  if (
    (technologiesError && !isTechnologiesEmpty) ||
    (!technologies && !isTechnologiesEmpty) ||
    (projectsError && !isProjectsEmpty) ||
    (!projects && !isProjectsEmpty)
  ) {
    return (
      <Error
        content="projects"
        onRetry={() => {
          void refetchTechnologies();
          void refetchProjects();
        }}
      />
    );
  }

  const technologiesList = technologies?.technologies ?? [];
  const projectsList = projects?.projects ?? [];

  return (
    <div className="mx-auto flex w-full flex-col gap-6">
      <PageHeader
        title="Projects"
        subtitle={SUBTITLE}
        actions={
          <Form
            technologies={technologiesList}
            isCreatingProject={isCreatingProject}
            submitProject={createProjectAsync}
          />
        }
      />
      <List
        projects={projectsList}
        technologies={technologiesList}
        isUpdatingProject={isUpdatingProject}
        isDeletingProject={isDeletingProject}
        updateProjectAsync={updateProjectAsync}
        onDeleteProject={deleteProject}
      />
    </div>
  );
}
