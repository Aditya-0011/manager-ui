import { createFileRoute } from "@tanstack/react-router";

import Experiences from "@/pages/Experiences";

export const Route = createFileRoute("/_app/experiences")({
  component: Experiences,
});
