import { toast } from "sonner";

import { isNotFoundError, useDataQuery, useDataMutation } from "@/api/handler";
import {
  type DeleteMessageRequest,
  type GetMessagesResponse,
  type SimpleResponse,
} from "@/lib/objects";

import { List } from "@/components/pages/messages/List";

import { Error } from "@/components/Error";
import { CardGridSkeleton } from "@/components/pages/CardGridSkeleton";
import { PageHeader } from "@/components/pages/PageHeader";

const SUBTITLE = "Certainly not from your loved ones… or maybe they are.";

export default function Messages() {
  const { data, isLoading, error, refetch } = useDataQuery<
    null,
    GetMessagesResponse
  >("manager", ["messages"], "/message/list", false);

  const { mutate: deleteMessage, isPending } = useDataMutation<
    DeleteMessageRequest,
    SimpleResponse
  >("manager", "/message/delete", false, {
    invalidateKey: [["messages"]],
    onSuccess: (response) => {
      toast.success(response.message);
    },
  });

  if (isLoading) {
    return (
      <CardGridSkeleton title="Messages" subtitle={SUBTITLE} label="messages" />
    );
  }

  const isEmpty = isNotFoundError(error);
  if ((error && !isEmpty) || (!data && !isEmpty)) {
    return <Error content="messages" onRetry={() => void refetch()} />;
  }

  const messagesList = data?.messages ?? [];

  return (
    <div className="mx-auto flex w-full flex-col gap-6">
      <PageHeader title="Messages" subtitle={SUBTITLE} />

      <List
        data={messagesList}
        isDeleting={isPending}
        onDelete={deleteMessage}
      />
    </div>
  );
}
