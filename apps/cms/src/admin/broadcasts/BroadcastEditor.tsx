"use client";

import type { ChangeEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Button,
  ConfirmationModal,
  TextareaInput,
  TextInput,
  toast,
  useModal,
} from "@payloadcms/ui";

import type { Locale } from "@iaeste/validators/locale";
import { locales } from "@iaeste/validators/locale";

import type { FilterValues } from "../filters";
import type { CommitteeOption } from "../leads/committees";
import type { ContentErrors } from "./validation";
import { FilterFields } from "../components/FilterFields";
import { Notice } from "../components/Notice";
import { confirmedPeople, localeLabels } from "../labels";
import { paths } from "../paths";
import { deleteDraftAction, saveDraftAction } from "./actions";
import { SendPanel } from "./SendPanel";
import { useAudience } from "./useAudience";
import { usePreview } from "./usePreview";
import { placeholderList } from "./validation";

interface Draft {
  id?: string;
  subject: string;
  body: string;
  filters: FilterValues;
}

interface BroadcastEditorProps {
  initial: Draft;
  userEmail: string;
  committees: CommitteeOption[];
}

const deleteModalSlug = "delete-broadcast";

/**
 * The error under a field, announced and linked to its input. Payload's
 * TextInput and TextareaInput pass no aria attributes through, so they are
 * set on the rendered element.
 */
function useFieldError(path: string, message: string | undefined) {
  useEffect(() => {
    const input = document.getElementById(`field-${path}`);
    if (!input) return;
    if (message) {
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", `${path}-error`);
    } else {
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
    }
  }, [path, message]);
  return message ? (
    <p id={`${path}-error`} className="iaeste-field-error" role="alert">
      {message}
    </p>
  ) : undefined;
}

/** Compose a broadcast: content, audience, preview, test and send. */
export function BroadcastEditor({
  initial,
  userEmail,
  committees,
}: BroadcastEditorProps) {
  const router = useRouter();
  const { openModal } = useModal();
  const [subject, setSubject] = useState(initial.subject);
  const [body, setBody] = useState(initial.body);
  const [filters, setFilters] = useState(initial.filters);
  const [locale, setLocale] = useState<Locale>("es");
  const [errors, setErrors] = useState<ContentErrors>({});
  const [problem, setProblem] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(!initial.id);
  // The ref is for the async handlers, which may run after a re-render; the
  // state is for rendering.
  const id = useRef(initial.id);
  const [savedId, setSavedId] = useState(initial.id);
  // Counts edits, so a save does not mark as saved what was typed while it
  // was on its way.
  const revision = useRef(0);

  const subjectError = useFieldError("broadcast-subject", errors.subject);
  const bodyError = useFieldError("broadcast-body", errors.body);
  const { audience, recount, setAudience } = useAudience(filters);
  const preview = usePreview(subject, body, locale);

  const edit =
    <T,>(set: (value: T) => void) =>
    (value: T) => {
      set(value);
      revision.current += 1;
      setDirty(true);
    };

  /** Saves if needed and returns the draft id, or null on failure. */
  const ensureSaved = async (): Promise<string | null> => {
    if (id.current && !dirty) return id.current;
    setSaving(true);
    setProblem(null);
    const savingRevision = revision.current;
    try {
      const result = await saveDraftAction({
        ...(id.current ? { id: id.current } : {}),
        subject,
        body,
        filters,
      });
      if (!result.ok) {
        setErrors(result.error.fields ?? {});
        setProblem(result.error.message);
        return null;
      }
      setErrors({});
      if (revision.current === savingRevision) setDirty(false);
      const created = !id.current;
      id.current = result.data.id;
      setSavedId(result.data.id);
      if (created) {
        // Only the address changes: navigating would render the draft's page,
        // which mounts a new editor and drops what is typed or being sent.
        window.history.replaceState(null, "", paths.broadcast(result.data.id));
      }
      return result.data.id;
    } finally {
      setSaving(false);
    }
  };

  const save = async () => {
    if (await ensureSaved()) toast.success("Borrador guardado.");
  };

  const remove = async () => {
    if (!id.current) return;
    const result = await deleteDraftAction(id.current);
    if (!result.ok) {
      toast.error(result.error.message);
      return;
    }
    toast.success("Borrador borrado.");
    router.push(paths.broadcasts);
    router.refresh();
  };

  return (
    <>
      <header className="iaeste-view__header">
        <h1 className="iaeste-view__title">
          {savedId ? "Editar envío" : "Nuevo envío"}
        </h1>
        <div className="iaeste-actions">
          {savedId ? (
            <Button
              buttonStyle="secondary"
              size="medium"
              disabled={saving}
              onClick={() => {
                openModal(deleteModalSlug);
              }}
            >
              Borrar borrador
            </Button>
          ) : null}
          <Button
            buttonStyle="primary"
            size="medium"
            disabled={saving || (!dirty && Boolean(savedId))}
            onClick={() => void save()}
          >
            {saving ? "Guardando…" : dirty ? "Guardar borrador" : "Guardado"}
          </Button>
        </div>
      </header>

      {problem ? <Notice type="error">{problem}</Notice> : null}

      <div className="iaeste-editor">
        <div className="iaeste-editor__form">
          <section className="iaeste-panel">
            <h2 className="iaeste-panel__title">Mensaje</h2>
            <TextInput
              path="broadcast-subject"
              label="Asunto"
              required
              value={subject}
              onChange={(event: ChangeEvent<HTMLInputElement>) => {
                edit(setSubject)(event.target.value);
              }}
              showError={Boolean(errors.subject)}
              Error={subjectError}
            />
            <TextareaInput
              path="broadcast-body"
              label="Texto"
              required
              rows={14}
              value={body}
              onChange={(event) => {
                edit(setBody)(event.target.value);
              }}
              showError={Boolean(errors.body)}
              Error={bodyError}
              description={`Markdown: **negrita**, *cursiva*, [enlace](https://…), listas con «-». Un salto de línea se respeta. Puedes usar ${placeholderList} para personalizarlo.`}
            />
          </section>

          <section className="iaeste-panel">
            <h2 className="iaeste-panel__title">Destinatarios</h2>
            <p className="iaeste-audience" aria-live="polite">
              {audience.status === "error" ? (
                <span className="iaeste-audience__error">
                  {audience.message}
                </span>
              ) : audience.count === null ? (
                "Contando…"
              ) : (
                <>
                  Llegará a <strong>{confirmedPeople(audience.count)}</strong>
                  {audience.status === "loading" ? " (actualizando…)" : ""}.
                </>
              )}
            </p>
            <p className="iaeste-panel__intro">
              Solo se envía a contactos confirmados. Sin filtros, a todos.
            </p>
            <FilterFields
              values={filters}
              onChange={edit(setFilters)}
              showStatus={false}
              committees={committees}
              idPrefix="audience"
            />
          </section>

          <SendPanel
            subject={subject}
            userEmail={userEmail}
            locale={locale}
            audience={audience}
            ensureSaved={ensureSaved}
            recount={recount}
            onAudienceChanged={(count) => {
              setAudience({ status: "ready", count });
            }}
            onDraftUnsupported={() => {
              setDirty(true);
            }}
            busy={saving}
          />
        </div>

        <section className="iaeste-panel iaeste-editor__preview">
          <div className="iaeste-preview__header">
            <h2 className="iaeste-panel__title">Vista previa</h2>
            <div
              className="iaeste-segmented"
              role="group"
              aria-label="Idioma del pie"
            >
              {locales.map((code) => (
                <button
                  key={code}
                  type="button"
                  className="iaeste-segmented__option"
                  aria-pressed={locale === code}
                  onClick={() => {
                    setLocale(code);
                  }}
                >
                  {localeLabels[code]}
                </button>
              ))}
            </div>
          </div>
          <p className="iaeste-panel__intro">
            Con datos de ejemplo. El idioma cambia el pie del email; cada
            persona lo recibe en el suyo.
          </p>
          {preview.status === "empty" ? (
            <p className="iaeste-empty">
              Escribe el asunto y el texto para ver cómo quedará.
            </p>
          ) : (
            <>
              {preview.status === "error" ? (
                <Notice type="warning">{preview.message}</Notice>
              ) : null}
              {preview.preview ? (
                <>
                  <p className="iaeste-preview__subject">
                    <span>Asunto:</span> {preview.preview.subject}
                  </p>
                  <iframe
                    className="iaeste-preview__frame"
                    title="Vista previa del email"
                    sandbox=""
                    srcDoc={preview.preview.html}
                    aria-busy={preview.status === "loading"}
                  />
                </>
              ) : (
                <p className="iaeste-empty">Preparando la vista previa…</p>
              )}
            </>
          )}
        </section>
      </div>

      <ConfirmationModal
        modalSlug={deleteModalSlug}
        heading="¿Borrar este borrador?"
        body={<p>Se borrará el borrador «{subject}». No se puede deshacer.</p>}
        confirmLabel="Borrar"
        confirmingLabel="Borrando…"
        cancelLabel="Cancelar"
        onConfirm={remove}
      />
    </>
  );
}
