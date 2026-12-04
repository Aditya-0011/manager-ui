import { useState } from "react";

import { EyeOff, GraduationCap } from "lucide-react";

import {
  getTechnologyCategoryLabel,
  getTechnologyVisibilityLabel,
  TECHNOLOGY_CATEGORY_OPTIONS,
  TechnologyCategory,
  TechnologyVisibility,
  type Technology,
  type TechnologyUpdateRequest,
  type DeleteRequest,
} from "@/lib/objects";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import { Form } from "@/components/pages/technologies/Form";

import { ListSearch } from "@/components/pages/ListSearch";
import { UpdatedOn } from "@/components/pages/UpdatedOn";
import { Delete } from "@/components/pages/Delete";

type ListProps = {
  technologies: Technology[];
  isUpdating: boolean;
  isDeleting: boolean;
  updateAsync: (request: TechnologyUpdateRequest) => Promise<boolean>;
  onDelete: (request: DeleteRequest) => void;
};

export function List({
  technologies,
  isUpdating,
  isDeleting,
  updateAsync,
  onDelete,
}: ListProps) {
  const [search, setSearch] = useState("");

  const categoryStyles = (x: number): string => {
    switch (x) {
      case TechnologyCategory.Language:
        return "bg-indigo-500/10 text-indigo-400 ring-indigo-500";
      case TechnologyCategory.Frontend:
        return "bg-blue-500/10 text-blue-400 ring-blue-500";
      case TechnologyCategory.Backend:
        return "bg-purple-500/10 text-purple-400 ring-purple-500";
      case TechnologyCategory.Db:
        return "bg-sky-500/10 text-sky-400 ring-sky-500";
      case TechnologyCategory.Apis:
        return "bg-teal-500/10 text-teal-400 ring-teal-500";
      case TechnologyCategory.Cloud:
        return "bg-emerald-500/10 text-emerald-400 ring-emerald-500";
      case TechnologyCategory.Tool:
        return "bg-orange-500/10 text-orange-400 ring-orange-500";
      default:
        return "bg-gray-500/10 text-gray-400 ring-gray-500";
    }
  };

  const categoryOrder = (x: number): number => {
    const index = (TECHNOLOGY_CATEGORY_OPTIONS as readonly number[]).indexOf(x);
    return index === -1 ? TECHNOLOGY_CATEGORY_OPTIONS.length : index;
  };

  if (technologies.length === 0) {
    return (
      <p className="text-muted-foreground py-10 text-center text-sm">
        No technologies found.
      </p>
    );
  }

  const query = search.trim().toLowerCase();
  const visible = [
    ...(query
      ? technologies.filter((tech) =>
          [
            tech.name,
            getTechnologyCategoryLabel(tech.category),
            getTechnologyVisibilityLabel(tech.visibility),
          ].some((text) => text.toLowerCase().includes(query)),
        )
      : technologies),
  ].sort(
    (a, b) =>
      categoryOrder(a.category) - categoryOrder(b.category) ||
      a.name.localeCompare(b.name),
  );

  return (
    <div className="flex flex-col gap-4">
      <ListSearch
        label="Search technologies"
        placeholder="Search technologies…"
        value={search}
        onChange={setSearch}
      />
      {visible.length === 0 ? (
        <p className="text-muted-foreground py-10 text-center text-sm">
          No technologies match "{search.trim()}".
        </p>
      ) : (
        <div className="columns-1 gap-4 pb-4 sm:columns-2 lg:columns-3 xl:columns-4">
          {visible.map((tech) => {
            const categoryLabel = getTechnologyCategoryLabel(tech.category);

            return (
              <Card
                key={tech.id}
                className="group bg-muted/5 hover:bg-muted/50 mb-4 break-inside-avoid ring ring-white/10 backdrop-blur transition-colors hover:ring-white/30"
              >
                <div className="flex h-32 w-full overflow-hidden rounded-t-lg border-b">
                  <div className="bg-muted/10 flex flex-1 items-center justify-center p-6 transition-colors group-hover:bg-white/10">
                    <img
                      key={`${tech.image_url}|${tech.fallback_image_url}`}
                      src={tech.image_url}
                      alt={tech.name}
                      width={80}
                      height={80}
                      loading="lazy"
                      decoding="async"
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
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>

                  <div className="bg-muted/30 flex flex-1 items-center justify-center border-r p-6 transition-colors group-hover:bg-white/5">
                    <img
                      key={tech.fallback_image_url}
                      src={tech.fallback_image_url}
                      alt={`${tech.name} fallback`}
                      width={80}
                      height={80}
                      loading="lazy"
                      decoding="async"
                      onError={(event) => {
                        event.currentTarget.style.visibility = "hidden";
                      }}
                      className="h-full w-full object-contain opacity-50 grayscale transition-all duration-300 group-hover:scale-110 group-hover:opacity-100 group-hover:grayscale-0"
                    />
                  </div>
                </div>

                <CardContent className="flex flex-1 flex-col justify-between p-4 pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="min-w-0 text-lg leading-tight font-semibold tracking-tight wrap-anywhere">
                      {tech.name}
                    </h3>
                    <div className="flex shrink-0 flex-col items-end gap-1.5">
                      <Badge
                        variant="outline"
                        className={`px-1.5 py-0.5 text-[11px] tracking-wider uppercase ring ${categoryStyles(tech.category)}`}
                      >
                        {categoryLabel}
                      </Badge>
                      {tech.visibility === TechnologyVisibility.Academic ? (
                        <Badge
                          variant="outline"
                          className="bg-yellow-500/10 px-1.5 py-0.5 text-[11px] tracking-wider text-yellow-400 uppercase ring ring-yellow-500"
                        >
                          <GraduationCap aria-hidden="true" />
                          Academic
                        </Badge>
                      ) : tech.visibility === TechnologyVisibility.Hidden ? (
                        <Badge
                          variant="outline"
                          className="bg-neutral-500/10 px-1.5 py-0.5 text-[11px] tracking-wider text-neutral-400 uppercase ring ring-neutral-500"
                        >
                          <EyeOff aria-hidden="true" />
                          Hidden
                        </Badge>
                      ) : null}
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="bg-muted/5 flex items-center justify-between border-t p-3">
                  <UpdatedOn value={tech.updated_at} />

                  <div className="flex items-center gap-1 pointer-coarse:gap-2">
                    <Form
                      data={tech}
                      isUpdating={isUpdating}
                      submit={updateAsync}
                    />

                    <Delete
                      id={tech.id}
                      description="This action cannot be undone. This will delete the technology"
                      name={tech.name}
                      isDeleting={isDeleting}
                      onDelete={onDelete}
                    />
                  </div>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
