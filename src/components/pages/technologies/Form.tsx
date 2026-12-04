import { useState } from "react";
import { useForm } from "@tanstack/react-form";

import { Edit2, Plus, Save, X } from "lucide-react";

import {
  getTechnologyCategoryLabel,
  getTechnologyVisibilityLabel,
  TECHNOLOGY_CATEGORY_OPTIONS,
  TECHNOLOGY_VISIBILITY_OPTIONS,
  TechnologyCategory,
  TechnologyVisibility,
  TechnologyCreateRequestSchema,
  TechnologyUpdateRequestSchema,
  type Technology,
  type TechnologyCreateRequest,
  type TechnologyUpdateRequest,
} from "@/lib/objects";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { IconTooltip } from "@/components/IconTooltip";

type FormProps =
  | {
      data: Technology;
      isCreating?: undefined;
      isUpdating: boolean;
      submit: (request: TechnologyUpdateRequest) => Promise<boolean>;
    }
  | {
      data?: undefined;
      isCreating: boolean;
      isUpdating?: undefined;
      submit: (request: TechnologyCreateRequest) => Promise<boolean>;
    };

export function Form({ data, isCreating, isUpdating, submit }: FormProps) {
  const [open, setOpen] = useState(false);

  const defaultValues: TechnologyUpdateRequest | TechnologyCreateRequest = data
    ? {
        id: data.id,
        name: data.name,
        image_url: data.image_url,
        fallback_image_url: data.fallback_image_url,
        category: data.category,
        visibility: data.visibility || TechnologyVisibility.Shown,
      }
    : {
        name: "",
        image_url: "",
        fallback_image_url: "",
        category: TechnologyCategory.Invalid as TechnologyCategory,
        visibility: TechnologyVisibility.Shown as TechnologyVisibility,
      };
  const {
    Field: FormField,
    handleSubmit,
    reset,
  } = useForm({
    defaultValues,
    validators: {
      onSubmit: data
        ? TechnologyUpdateRequestSchema.omit({ id: true })
        : TechnologyCreateRequestSchema,
    },
    onSubmit: async ({ value }) => {
      const saved = data
        ? await submit({
            ...value,
            id: data.id,
          } as TechnologyUpdateRequest)
        : await submit(value as TechnologyCreateRequest);
      if (!saved) return;
      reset();
      setOpen(false);
    },
  });

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        setOpen(isOpen);
        if (!isOpen) reset();
      }}
    >
      <IconTooltip label={data ? "Edit Technology" : undefined}>
        <DialogTrigger
          render={
            data ? (
              <Button
                aria-label={`Edit ${data.name}`}
                variant="ghost"
                size="icon-sm"
                className="rounded-md text-sky-500 hover:bg-sky-500/10 hover:text-sky-400 hover:ring hover:ring-sky-500 pointer-coarse:size-10"
              />
            ) : (
              <Button className="rounded-md bg-sky-500 hover:bg-neutral-950 hover:text-sky-500 hover:ring hover:ring-sky-500" />
            )
          }
        >
          {data ? (
            <Edit2 aria-hidden="true" />
          ) : (
            <>
              <Plus aria-hidden="true" /> Add
            </>
          )}
        </DialogTrigger>
      </IconTooltip>
      <DialogContent
        className="border border-white bg-neutral-950 sm:max-w-106.25"
        showCloseButton={false}
      >
        <form
          noValidate
          className="grid gap-6"
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          <DialogHeader>
            <DialogTitle>
              {data ? (
                <>
                  Update{" "}
                  <span className="wrap-anywhere text-sky-500">
                    {data.name}
                  </span>
                </>
              ) : (
                <>
                  Add <span className="text-sky-500">technology</span>
                </>
              )}
            </DialogTitle>
            <DialogDescription>
              {data
                ? "Let's hope you are not fixing any typos!"
                : "Try not to put any typos!"}
            </DialogDescription>
          </DialogHeader>
          <FieldGroup className="mt-1">
            <FormField
              name="name"
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      autoComplete="off"
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      disabled={isCreating || isUpdating}
                      type="text"
                      required
                      className="border-input rounded-md border bg-neutral-950 focus-visible:border-sky-500 focus-visible:ring-0 focus-visible:ring-sky-500"
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            />
            <FormField
              name="image_url"
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>Image URL</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      autoComplete="off"
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      type="url"
                      disabled={isCreating || isUpdating}
                      required
                      className="border-input rounded-md border bg-neutral-950 focus-visible:border-sky-500 focus-visible:ring-0 focus-visible:ring-sky-500"
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            />
            <FormField
              name="fallback_image_url"
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>
                      Fallback Image URL
                    </FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      autoComplete="off"
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      disabled={isCreating || isUpdating}
                      type="url"
                      required
                      className="border-input rounded-md border bg-neutral-950 focus-visible:border-sky-500 focus-visible:ring-0 focus-visible:ring-sky-500"
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            />
            <FormField
              name="category"
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>Category</FieldLabel>
                    <Select
                      name={field.name}
                      value={field.state.value.toString()}
                      onValueChange={(value) => {
                        field.handleChange(Number(value) as TechnologyCategory);
                      }}
                      disabled={isCreating || isUpdating}
                      aria-invalid={isInvalid}
                      required
                    >
                      <SelectTrigger
                        id={field.name}
                        className="border-input w-full rounded-md border bg-neutral-950 focus-visible:border-sky-500 focus-visible:ring-0 focus-visible:ring-sky-500"
                      >
                        <SelectValue>
                          {(val: string | null) =>
                            val &&
                            (
                              TECHNOLOGY_CATEGORY_OPTIONS as readonly number[]
                            ).includes(Number(val))
                              ? getTechnologyCategoryLabel(
                                  Number(val) as TechnologyCategory,
                                )
                              : "Select Category"
                          }
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent className="border-input rounded-md border px-1 py-2">
                        {TECHNOLOGY_CATEGORY_OPTIONS.map((value) => (
                          <SelectItem
                            key={value}
                            value={value.toString()}
                            className="rounded-md"
                          >
                            {getTechnologyCategoryLabel(value)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            />
            <FormField
              name="visibility"
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>Visibility</FieldLabel>
                    <Select
                      name={field.name}
                      value={field.state.value.toString()}
                      onValueChange={(value) => {
                        field.handleChange(
                          Number(value) as TechnologyVisibility,
                        );
                      }}
                      disabled={isCreating || isUpdating}
                      aria-invalid={isInvalid}
                      required
                    >
                      <SelectTrigger
                        id={field.name}
                        aria-describedby={`${field.name}-description`}
                        className="border-input w-full rounded-md border bg-neutral-950 focus-visible:border-sky-500 focus-visible:ring-0 focus-visible:ring-sky-500"
                      >
                        <SelectValue>
                          {(val: string | null) =>
                            val && Number(val) > TechnologyVisibility.Invalid
                              ? getTechnologyVisibilityLabel(
                                  Number(val) as TechnologyVisibility,
                                )
                              : "Select Visibility"
                          }
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent className="border-input rounded-md border px-1 py-2">
                        {TECHNOLOGY_VISIBILITY_OPTIONS.map((value) => (
                          <SelectItem
                            key={value}
                            value={value.toString()}
                            className="rounded-md"
                          >
                            {getTechnologyVisibilityLabel(value)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FieldDescription id={`${field.name}-description`}>
                      Academic shows it only in the Academics card. Hidden keeps
                      it off the Technology section, but it stays selectable on
                      projects and experiences.
                    </FieldDescription>
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            />
          </FieldGroup>
          <DialogFooter>
            <Field orientation="horizontal" className="justify-end">
              <DialogClose
                render={
                  <Button
                    type="button"
                    variant="outline"
                    size="default"
                    onClick={() => reset()}
                    className="flex items-center gap-1.5 rounded-md"
                  />
                }
              >
                <X className="size-4" aria-hidden="true" />
                Cancel
              </DialogClose>
              <Button
                type="submit"
                disabled={isCreating || isUpdating}
                className="flex items-center gap-1.5 rounded-md bg-neutral-950 text-sky-500 hover:bg-sky-500/10 hover:text-sky-600 hover:inset-ring hover:ring-sky-500"
              >
                <Save className="size-4" aria-hidden="true" />
                {isCreating || isUpdating ? "Saving…" : "Save"}
              </Button>
            </Field>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
