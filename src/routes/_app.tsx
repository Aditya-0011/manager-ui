import { createFileRoute } from "@tanstack/react-router";

import { RootLayout } from "@/layouts/Root";

type AppSearch = {
  auth?: string;
};

export const Route = createFileRoute("/_app")({
  validateSearch: (search: Record<string, unknown>): AppSearch =>
    search.auth === undefined ? {} : { auth: String(search.auth) },
  component: RootLayout,
});
