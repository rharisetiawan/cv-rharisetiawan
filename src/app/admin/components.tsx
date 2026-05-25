"use client";

import { Plus, Save, Trash2 } from "lucide-react";
import { useFormStatus } from "react-dom";
import type { AddItemKind } from "./actions";

export function AdminSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-border bg-surface/60">
      <div className="px-5 sm:px-6 pt-5 sm:pt-6">
        <h2 className="text-lg sm:text-xl font-bold">{title}</h2>
        {description && (
          <p className="text-sm text-foreground-muted mt-1">{description}</p>
        )}
      </div>
      <div className="px-5 sm:px-6 py-5 sm:py-6">{children}</div>
    </section>
  );
}

function SaveButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand-blue text-white text-sm font-semibold hover:bg-blue-700 disabled:opacity-60 transition-colors"
    >
      <Save size={14} />
      {pending ? "Saving…" : "Save changes"}
    </button>
  );
}

function AddButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-surface text-foreground text-sm font-semibold hover:bg-surface-hover disabled:opacity-60 transition-colors"
    >
      <Plus size={14} />
      {pending ? "Adding…" : label}
    </button>
  );
}

function RemoveButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-red-500/40 bg-red-500/10 text-red-400 text-xs font-semibold hover:bg-red-500/20 disabled:opacity-60 transition-colors"
      aria-label={label}
    >
      <Trash2 size={12} /> {label}
    </button>
  );
}

export function FormCard({
  action,
  children,
  addAction,
  addLabel,
}: {
  action: (formData: FormData) => Promise<void>;
  children: React.ReactNode;
  addAction?: () => Promise<void>;
  addLabel?: string;
}) {
  return (
    <div className="space-y-4">
      <form action={action} className="space-y-5">
        {children}
        <div className="flex items-center justify-end pt-2">
          <SaveButton />
        </div>
      </form>
      {addAction && addLabel && (
        <form action={addAction} className="flex justify-end">
          <AddButton label={addLabel} />
        </form>
      )}
    </div>
  );
}

export function ItemRow({
  children,
  removeAction,
  kind,
  id,
}: {
  children: React.ReactNode;
  removeAction: (kind: AddItemKind, id: string) => Promise<void>;
  kind: AddItemKind;
  id: string;
}) {
  const boundRemove = removeAction.bind(null, kind, id);
  return (
    <div className="space-y-3 rounded-xl border border-border bg-background/60 p-4">
      {children}
      <div className="flex justify-end">
        <form action={boundRemove}>
          <RemoveButton label="Remove" />
        </form>
      </div>
    </div>
  );
}

export function Field({
  label,
  name,
  type = "text",
  defaultValue = "",
  multiline = false,
  hint,
}: {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string;
  multiline?: boolean;
  hint?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-semibold text-foreground-muted block">
        {label}
      </label>
      {multiline ? (
        <textarea
          name={name}
          defaultValue={defaultValue}
          rows={3}
          className="w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-brand-blue transition-colors resize-y"
        />
      ) : (
        <input
          name={name}
          type={type}
          defaultValue={defaultValue}
          className="w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-brand-blue transition-colors"
        />
      )}
      {hint && <p className="text-[11px] text-foreground-soft">{hint}</p>}
    </div>
  );
}
