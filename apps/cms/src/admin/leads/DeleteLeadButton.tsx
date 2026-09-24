"use client";

import { useRouter } from "next/navigation";
import { Button, ConfirmationModal, toast, useModal } from "@payloadcms/ui";

import { paths } from "../paths";
import { deleteLeadAction } from "./actions";

interface DeleteLeadButtonProps {
  id: string;
  email: string;
  /** Only administrators may erase; editors see why they cannot. */
  allowed: boolean;
}

const modalSlug = "delete-lead";

/** Erases a lead after an explicit confirmation. */
export function DeleteLeadButton({
  id,
  email,
  allowed,
}: DeleteLeadButtonProps) {
  const { openModal } = useModal();
  const router = useRouter();

  const onConfirm = async () => {
    const result = await deleteLeadAction(id);
    if (!result.ok) {
      toast.error(result.error.message);
      return;
    }
    toast.success(`Se han borrado los datos de ${email}.`);
    router.push(paths.leads);
    router.refresh();
  };

  return (
    <>
      <Button
        buttonStyle="secondary"
        className="iaeste-button-danger"
        margin={false}
        size="medium"
        disabled={!allowed}
        onClick={() => {
          openModal(modalSlug);
        }}
        {...(allowed
          ? {}
          : { tooltip: "Solo un administrador puede borrar contactos." })}
      >
        Borrar contacto
      </Button>
      <ConfirmationModal
        modalSlug={modalSlug}
        heading="¿Borrar este contacto?"
        body={
          <p>
            Se borrarán para siempre los datos de <strong>{email}</strong> y su
            historial de envíos. Úsalo para atender una solicitud de supresión
            de datos. No se puede deshacer.
          </p>
        }
        confirmLabel="Borrar para siempre"
        confirmingLabel="Borrando…"
        cancelLabel="Cancelar"
        onConfirm={onConfirm}
      />
    </>
  );
}
