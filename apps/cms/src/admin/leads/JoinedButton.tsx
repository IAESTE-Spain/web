"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button, toast } from "@payloadcms/ui";

import { setJoinedAction } from "./actions";

/** Marks a lead as a committee member, or takes the mark back. */
export function JoinedButton({ id, joined }: { id: string; joined: boolean }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const onClick = () => {
    startTransition(async () => {
      const result = await setJoinedAction(id, !joined);
      if (!result.ok) {
        toast.error(result.error.message);
        return;
      }
      router.refresh();
    });
  };

  return (
    <Button
      buttonStyle={joined ? "secondary" : "primary"}
      margin={false}
      size="medium"
      disabled={pending}
      onClick={onClick}
    >
      {joined ? "Quitar de miembros" : "Se ha unido al comité"}
    </Button>
  );
}
