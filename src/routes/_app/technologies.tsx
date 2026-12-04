import { createFileRoute } from "@tanstack/react-router";

import Technologies from "@/pages/Technologies";

export const Route = createFileRoute("/_app/technologies")({
  component: Technologies,
});
