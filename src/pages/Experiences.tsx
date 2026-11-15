import { toast } from "sonner";

import { isNotFoundError, useDataQuery, useDataMutation } from "@/api/handler";

import {
  type DeleteRequest,
  type SimpleResponse,
  type GetTechnologiesResponse,
  type GetProjectsResponse,
  type GetExperiencesResponse,
  type ExperienceCreateRequest,
  type ExperienceUpdateRequest,
} from "@/lib/objects";

import { Form } from "@/components/pages/experiences/Form";
import { List } from "@/components/pages/experiences/List";

import { Error } from "@/components/Error";
import { CardGridSkeleton } from "@/components/pages/CardGridSkeleton";
import { PageHeader } from "@/components/pages/PageHeader";

const SUBTITLE = "Cheers to your slavery!";

export default function Experiences() {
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

  const {
    data: experiences,
    isLoading: isLoadingExperiences,
    error: experiencesError,
    refetch: refetchExperiences,
  } = useDataQuery<null, GetExperiencesResponse>(
    "manager",
    ["experiences"],
    "/experience/list",
    false,
  );

  const { submit: createExperienceAsync, isPending: isCreatingExperience } =
    useDataMutation<ExperienceCreateRequest, SimpleResponse>(
      "manager",
      "/experience/add",
      false,
      {
        invalidateKey: [["experiences"]],
        onSuccess: (data) => {
          toast.success(data.message);
        },
      },
    );

  const { submit: updateExperienceAsync, isPending: isUpdatingExperience } =
    useDataMutation<ExperienceUpdateRequest, SimpleResponse>(
      "manager",
      "/experience/edit",
      false,
      {
        invalidateKey: [["experiences"]],
        onSuccess: (data) => {
          toast.success(data.message);
        },
      },
    );

  const { mutate: deleteExperience, isPending: isDeletingExperience } =
    useDataMutation<DeleteRequest, SimpleResponse>(
      "manager",
      "/experience/delete",
      false,
      {
        invalidateKey: [["experiences"]],
        onSuccess: (data) => {
          toast.success(data.message);
        },
      },
    );

  if (isLoadingTechnologies || isLoadingProjects || isLoadingExperiences) {
    return (
      <CardGridSkeleton
        title="Experience"
        subtitle={SUBTITLE}
        label="experiences"
      />
    );
  }
  const isTechnologiesEmpty = isNotFoundError(technologiesError);
  const isProjectsEmpty = isNotFoundError(projectsError);
  const isExperiencesEmpty = isNotFoundError(experiencesError);

  if (
    (technologiesError && !isTechnologiesEmpty) ||
    (!technologies && !isTechnologiesEmpty) ||
    (projectsError && !isProjectsEmpty) ||
    (!projects && !isProjectsEmpty) ||
    (experiencesError && !isExperiencesEmpty) ||
    (!experiences && !isExperiencesEmpty)
  ) {
    return (
      <Error
        content="experiences"
        onRetry={() => {
          void refetchTechnologies();
          void refetchProjects();
          void refetchExperiences();
        }}
      />
    );
  }

  const technologiesList = technologies?.technologies ?? [];
  const projectsList = projects?.projects ?? [];
  const experiencesList = experiences?.experiences ?? [];

  return (
    <div className="mx-auto flex w-full flex-col gap-6">
      <PageHeader
        title="Experience"
        subtitle={SUBTITLE}
        actions={
          <Form
            technologies={technologiesList}
            projects={projectsList}
            isCreatingExperience={isCreatingExperience}
            submitExperience={createExperienceAsync}
          />
        }
      />
      <List
        technologies={technologiesList}
        projects={projectsList}
        experiences={experiencesList}
        isUpdatingExperience={isUpdatingExperience}
        isDeletingExperience={isDeletingExperience}
        updateExperienceAsync={updateExperienceAsync}
        onDeleteExperience={deleteExperience}
      />
    </div>
  );
}
