"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, ConfirmationModal, toast, useModal } from "@payloadcms/ui";

import type { Locale } from "@iaeste/validators/locale";

import type { Result } from "../api/result";
import type { AudienceState } from "./useAudience";
import { Notice } from "../components/Notice";
import { confirmedPeople, people } from "../labels";
import { sendBroadcastAction, sendTestAction } from "./actions";

const testSubjectPrefix: Record<Locale, string> = {
  es: "[Prueba]",
  en: "[Test]",
  ca: "[Prova]",
};

const modalSlug = "send-broadcast";

interface SendPanelProps {
  subject: string;
  userEmail: string;
  locale: Locale;
  audience: AudienceState;
  /** Saves pending changes; the draft id, or null if saving failed. */
  ensureSaved: () => Promise<string | null>;
  recount: () => Promise<Result<number>>;
  onAudienceChanged: (count: number) => void;
  /** The saved draft cannot be sent as it is and has to be saved again. */
  onDraftUnsupported: () => void;
  busy: boolean;
}

/**
 * Test and send. Sending needs an explicit confirmation that shows a fresh
 * recipient count, and passes that count to the API, which refuses if the
 * audience changed in between.
 */
export function SendPanel({
  subject,
  userEmail,
  locale,
  audience,
  ensureSaved,
  recount,
  onAudienceChanged,
  onDraftUnsupported,
  busy,
}: SendPanelProps) {
  const { openModal } = useModal();
  const router = useRouter();
  const [working, setWorking] = useState<"test" | "send" | null>(null);
  const [confirmCount, setConfirmCount] = useState(0);
  const [problem, setProblem] = useState<string | null>(null);

  const sendTest = async () => {
    setWorking("test");
    setProblem(null);
    try {
      const id = await ensureSaved();
      if (!id) return;
      const result = await sendTestAction(id, locale);
      if (result.ok) toast.success(`Prueba enviada a ${result.data.to}.`);
      else setProblem(result.error.message);
    } finally {
      setWorking(null);
    }
  };

  const prepareSend = async () => {
    setWorking("send");
    setProblem(null);
    try {
      const id = await ensureSaved();
      if (!id) return;
      const counted = await recount();
      if (!counted.ok) {
        setProblem(counted.error.message);
        return;
      }
      if (counted.data === 0) {
        setProblem(
          "Nadie cumple estos filtros ahora mismo, así que no hay a quién enviarlo.",
        );
        return;
      }
      setConfirmCount(counted.data);
      openModal(modalSlug);
    } finally {
      setWorking(null);
    }
  };

  const send = async () => {
    const id = await ensureSaved();
    if (!id) return;
    const result = await sendBroadcastAction(id, confirmCount);
    if (result.ok) {
      toast.success(`Enviado a ${people(result.data.stats.sent)}.`);
      router.refresh();
      return;
    }
    const { error } = result;
    if (
      error.code === "recipient_count_changed" &&
      error.actual !== undefined
    ) {
      onAudienceChanged(error.actual);
    }
    if (error.code === "unsupported_draft") onDraftUnsupported();
    setProblem(error.message);
    if (
      error.code === "already_sent" ||
      error.code === "send_in_progress" ||
      error.code === "send_failed"
    ) {
      toast.error(error.message);
      router.refresh();
    }
  };

  const disabled = busy || working !== null;

  return (
    <section className="iaeste-panel" aria-labelledby="send-heading">
      <h2 id="send-heading" className="iaeste-panel__title">
        Probar y enviar
      </h2>
      <p className="iaeste-panel__intro">
        La prueba llega a tu email ({userEmail}) con «
        {testSubjectPrefix[locale]}» en el asunto y datos de ejemplo en lugar de
        los de cada persona.
      </p>
      {problem ? <Notice type="error">{problem}</Notice> : null}
      <div className="iaeste-actions">
        <Button
          buttonStyle="secondary"
          size="medium"
          disabled={disabled}
          onClick={() => void sendTest()}
        >
          {working === "test" ? "Enviando prueba…" : "Enviarme una prueba"}
        </Button>
        <Button
          buttonStyle="primary"
          size="medium"
          disabled={
            disabled || (audience.status === "ready" && audience.count === 0)
          }
          onClick={() => void prepareSend()}
        >
          {working === "send" ? "Contando destinatarios…" : "Enviar…"}
        </Button>
      </div>
      <ConfirmationModal
        modalSlug={modalSlug}
        heading="¿Enviar ahora?"
        body={
          <>
            <p>
              «{subject}» se enviará a{" "}
              <strong>{confirmedPeople(confirmCount)}</strong> que cumplen los
              filtros.
            </p>
            <p>Una vez enviado no se puede deshacer ni editar.</p>
          </>
        }
        confirmLabel={`Enviar a ${people(confirmCount)}`}
        confirmingLabel="Enviando…"
        cancelLabel="Cancelar"
        onConfirm={send}
      />
    </section>
  );
}
