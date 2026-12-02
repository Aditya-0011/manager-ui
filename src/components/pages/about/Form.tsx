import { useForm } from "@tanstack/react-form";
import { Save } from "lucide-react";

import ReactMarkdown from "react-markdown";

import { toast } from "sonner";

import { useDataMutation, useDataQuery } from "@/api/handler";
import {
  UserEditRequestSchema,
  type GetChatModelsResponse,
  type UserEditRequest,
  type SimpleResponse,
  type UserDetailsResponse,
} from "@/lib/objects";

import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
} from "@/components/ui/field";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { UpdatedOn } from "@/components/pages/UpdatedOn";

const CHAT_OFF = "off";

export function Form({ data }: { data: UserDetailsResponse }) {
  const chatModels = useDataQuery<null, GetChatModelsResponse>(
    "manager",
    ["chatModels"],
    "/chat/models",
    false,
  );

  const { submit, isPending } = useDataMutation<
    UserEditRequest,
    SimpleResponse
  >("manager", "/user/edit", false, {
    onSuccess: (res) => {
      toast.success(res.message);
    },
    invalidateKey: [["userDetails"]],
  });

  const { Field: FormField, handleSubmit } = useForm({
    defaultValues: {
      about: data?.about ?? "",
      cover_image: data?.cover_image ?? "",
      chat_model: data?.chat_model ?? "",
    },
    validators: {
      onSubmit: UserEditRequestSchema,
    },
    onSubmit: async ({ value }) => {
      await submit(value);
    },
  });

  const savedModel = data?.chat_model ?? "";
  const availableModels = chatModels.data?.models ?? [];
  const modelOptions = [
    { value: CHAT_OFF, label: "Chatbot off" },
    ...availableModels.map(({ id, name }) => ({
      value: id,
      label: `${name} (${id})`,
    })),
    ...(savedModel && !availableModels.some(({ id }) => id === savedModel)
      ? [{ value: savedModel, label: `${savedModel} (not in list)` }]
      : []),
  ];

  return (
    <div className="mx-auto flex w-full flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold sm:text-3xl">About</h1>
          {data?.updated_at && <UpdatedOn value={data.updated_at} />}
        </div>
        <Button
          form="about-form"
          type="submit"
          className="flex items-center gap-1.5 rounded-md bg-sky-500 hover:bg-neutral-950 hover:text-sky-500 hover:ring hover:ring-sky-500"
          disabled={isPending}
        >
          <Save className="size-4" aria-hidden="true" />
          {isPending ? "Saving…" : "Save"}
        </Button>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
        id="about-form"
        className="flex flex-1 flex-col gap-6"
      >
        <FieldGroup>
          <div className="flex flex-1 flex-col gap-4 rounded-xl bg-neutral-950/70 p-4 md:flex-row md:p-6">
            <FormField
              name="about"
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <div className="flex w-full flex-col gap-2 md:w-1/2">
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Bio</FieldLabel>
                      <Textarea
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        autoComplete="off"
                        onChange={(event) =>
                          field.handleChange(event.target.value)
                        }
                        aria-invalid={isInvalid}
                        placeholder="Type markdown here…"
                        className="border-input h-full min-h-90 rounded-md border bg-transparent font-mono text-inherit focus-visible:border-sky-500 focus-visible:ring-0 focus-visible:ring-sky-500"
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  </div>
                );
              }}
            />

            <Separator
              orientation="vertical"
              className="hidden h-auto! w-px bg-white/20 md:block"
            />
            <Separator
              orientation="horizontal"
              className="h-px bg-white/20 md:hidden"
            />

            <FormField
              name="about"
              children={(field) => (
                <div
                  className="flex w-full flex-col gap-2 md:w-1/2"
                  data-color-mode="dark"
                >
                  <Field>
                    <FieldLabel>Preview</FieldLabel>
                    <div className="prose prose-invert prose-p:mt-0 prose-p:mb-5 prose-p:leading-normal prose-headings:font-mono prose-ul:my-5 prose-ol:my-5 prose-li:my-0 border-input h-full min-h-90 w-full max-w-none overflow-y-auto rounded-md border bg-transparent px-3 py-2 font-mono text-sm leading-normal shadow-sm">
                      <div className="rounded-md bg-transparent text-inherit">
                        <ReactMarkdown
                          components={{
                            ul: ({ children, className }) => (
                              <ul
                                className={`list-disc pl-4 ${className ?? ""}`}
                              >
                                {children}
                              </ul>
                            ),
                            ol: ({ children, className, start, type }) => (
                              <ol
                                className={`list-decimal pl-4 ${className ?? ""}`}
                                start={start ?? undefined}
                                type={
                                  type as
                                    "1" | "a" | "A" | "i" | "I" | undefined
                                }
                              >
                                {children}
                              </ol>
                            ),
                            a: ({
                              children,
                              className,
                              href,
                              title,
                              target,
                              rel,
                            }) => (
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
                          {field.state.value ||
                            "Start typing markdown to see a live preview."}
                        </ReactMarkdown>
                      </div>
                    </div>
                  </Field>
                </div>
              )}
            />
          </div>

          <div className="flex flex-1 flex-col gap-4 rounded-xl bg-neutral-950/70 p-4 md:flex-row md:p-6">
            <FormField
              name="cover_image"
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <div className="flex w-full flex-col gap-2 md:w-1/2">
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>
                        Cover Image URL
                      </FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        autoComplete="off"
                        onChange={(event) =>
                          field.handleChange(event.target.value)
                        }
                        aria-invalid={isInvalid}
                        placeholder="Type image URL here…"
                        className="border-input rounded-md border bg-transparent! font-mono text-inherit! focus-visible:border-sky-500 focus-visible:ring-0 focus-visible:ring-sky-500"
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  </div>
                );
              }}
            />

            <Separator
              orientation="vertical"
              className="hidden h-auto! w-px bg-white/20 md:block"
            />
            <Separator
              orientation="horizontal"
              className="h-px bg-white/20 md:hidden"
            />

            <FormField
              name="cover_image"
              children={(field) => (
                <div
                  className="flex w-full flex-col gap-2 md:w-1/2"
                  data-color-mode="dark"
                >
                  <span className="text-muted-foreground text-sm font-medium">
                    Preview
                  </span>

                  <div className="mx-auto mt-0 h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-neutral-900/70 text-base sm:mt-3 sm:h-48 sm:w-48 md:h-56 md:w-56 lg:h-72 lg:w-72">
                    <img
                      src={field.state.value || "https://placehold.co/640x640"}
                      key={field.state.value}
                      onError={(event) => {
                        const img = event.currentTarget;
                        if (img.dataset.fallback) {
                          img.style.visibility = "hidden";
                          return;
                        }
                        img.dataset.fallback = "1";
                        img.src = "https://placehold.co/640x640";
                      }}
                      alt="Preview"
                      className="h-full w-full rounded-full object-cover"
                    />
                  </div>
                </div>
              )}
            />
          </div>

          <div className="flex flex-col gap-2 rounded-xl bg-neutral-950/70 p-4 md:p-6">
            <FormField
              name="chat_model"
              children={(field) => (
                <Field>
                  <FieldLabel htmlFor={field.name}>Chatbot Model</FieldLabel>
                  <Select
                    items={modelOptions}
                    value={field.state.value || CHAT_OFF}
                    onValueChange={(value) => {
                      if (value === null) return;
                      field.handleChange(value === CHAT_OFF ? "" : value);
                    }}
                    disabled={isPending}
                  >
                    <SelectTrigger
                      id={field.name}
                      title={
                        modelOptions.find(
                          (option) =>
                            option.value === (field.state.value || CHAT_OFF),
                        )?.label
                      }
                      className="border-input w-full rounded-md border bg-neutral-950 focus-visible:border-sky-500 focus-visible:ring-0 focus-visible:ring-sky-500 md:max-w-md"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-input rounded-md border px-1 py-2">
                      {modelOptions.map((option) => (
                        <SelectItem
                          key={option.value}
                          value={option.value}
                          className="rounded-md"
                        >
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              )}
            />
            <p className="text-muted-foreground text-xs">
              {chatModels.isError
                ? "Could not load the model list right now."
                : "Changes reach the site within about a minute."}
            </p>
          </div>
        </FieldGroup>
      </form>
    </div>
  );
}
