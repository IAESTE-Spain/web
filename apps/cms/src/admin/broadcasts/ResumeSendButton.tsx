"use client";

import { useRouter } from "next/navigation";
import { Button, ConfirmationModal, toast, useModal } from "@payloadcms/ui";

import { people } from "../labels";
import { sendBroadcastAction } from "./actions";

const modalSlug = "resume-broadcast";

/** Resumes a send that stopped: only unsent rows are sent. */
export function ResumeSendButton({
  id,
  recipients,
}: {
  id: string;
  recipients: number;
}) {
  const { openModal } = useModal();
  const router = useRouter();

  const onConfirm = async () => {
    const result = await sendBroadcastAction(id, recipients);
    if (result.ok) {
      toast.success("Envío completado.");
    } else {
      toast.error(result.error.message);
    }
    router.refresh();
  };

  return (
    <div className="iaeste-actions">
      <Button
        buttonStyle="primary"
        size="medium"
        onClick={() => {
          openModal(modalSlug);
        }}
      >
        Reanudar envío
      </Button>
      <ConfirmationModal
        modalSlug={modalSlug}
        heading="¿Reanudar el envío?"
        body={
          <p>
            Se mandará a quien de las {people(recipients)} del envío aún no lo
            haya recibido. Nadie lo recibirá dos veces.
          </p>
        }
        confirmLabel="Reanudar"
        confirmingLabel="Enviando…"
        cancelLabel="Cancelar"
        onConfirm={onConfirm}
      />
    </div>
  );
}
