import { useEffect, useState } from 'react';
import {
  Loader2,
  Plus,
  Pencil,
  Trash2,
  X,
  Users,
  AlertCircle,
} from 'lucide-react';
import {
  addPerson,
  deletePerson,
  onPeopleChanged,
  updatePerson,
  type Person,
  type PersonInput,
} from '../db/people';

// ---------------------------------------------------------------------------
// Inline form for add / edit
// ---------------------------------------------------------------------------

function PersonForm({
  initial,
  onSubmit,
  onCancel,
  submitLabel,
}: {
  initial?: PersonInput;
  onSubmit: (data: PersonInput) => Promise<void>;
  onCancel: () => void;
  submitLabel: string;
}) {
  const [name, setName] = useState(initial?.name ?? '');
  const [email, setEmail] = useState(initial?.email ?? '');
  const [role, setRole] = useState(initial?.role ?? '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await onSubmit({ name, email, role: role || undefined });
      setName('');
      setEmail('');
      setRole('');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Operation failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[12px] border p-4 sm:p-5 md:p-6 space-y-3.5 animate-enter"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-hairline)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[14px] font-medium" style={{ color: 'var(--text-primary)' }}>
          {submitLabel === 'Save' ? 'Edit person' : 'Add new person'}
        </span>
        <button
          type="button"
          onClick={onCancel}
          className="min-h-[40px] min-w-[40px] sm:min-h-[32px] sm:min-w-[32px] flex items-center justify-center rounded-[8px] transition-[background-color,transform] ease-unslop duration-150 active:scale-[0.98] hover:bg-[var(--bg-raised)]"
          style={{ color: 'var(--text-muted)' }}
          aria-label="Cancel"
        >
          <X size={16} strokeWidth={1.5} />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className="h-11 sm:h-10 px-3 rounded-[8px] border text-[14px] sm:text-[13px] transition-[border-color,box-shadow] ease-unslop duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          style={{
            backgroundColor: 'var(--bg-page)',
            borderColor: 'var(--border-hairline)',
            color: 'var(--text-primary)',
          }}
        />
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="h-11 sm:h-10 px-3 rounded-[8px] border text-[14px] sm:text-[13px] transition-[border-color,box-shadow] ease-unslop duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          style={{
            backgroundColor: 'var(--bg-page)',
            borderColor: 'var(--border-hairline)',
            color: 'var(--text-primary)',
          }}
        />
        <input
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="Role (optional)"
          className="h-11 sm:h-10 px-3 rounded-[8px] border text-[14px] sm:text-[13px] transition-[border-color,box-shadow] ease-unslop duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          style={{
            backgroundColor: 'var(--bg-page)',
            borderColor: 'var(--border-hairline)',
            color: 'var(--text-primary)',
          }}
        />
      </div>

      {error && (
        <div
          className="flex items-center gap-2 text-[12px] rounded-[8px] px-3 py-2"
          style={{ backgroundColor: 'var(--negative-soft)', color: 'var(--negative)' }}
        >
          <AlertCircle size={14} strokeWidth={1.5} className="shrink-0" />
          <span className="break-words">{error}</span>
        </div>
      )}

      <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-1">
        <button
          type="button"
          onClick={onCancel}
          className="min-h-[44px] sm:min-h-[36px] w-full sm:w-auto justify-center px-4 sm:px-3.5 rounded-[8px] border text-[13px] sm:text-[12px] flex items-center transition-[background-color,transform] ease-unslop duration-150 active:scale-[0.98] hover:bg-[var(--bg-raised)]"
          style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={busy}
          className="min-h-[44px] sm:min-h-[36px] w-full sm:w-auto justify-center px-4 sm:px-3.5 rounded-[8px] text-[13px] sm:text-[12px] font-medium flex items-center gap-1.5 transition-[opacity,transform] ease-unslop duration-150 active:scale-[0.98] disabled:opacity-60"
          style={{
            backgroundColor: 'var(--btn-primary-bg)',
            color: 'var(--btn-primary-fg)',
          }}
        >
          {busy && <Loader2 size={13} strokeWidth={1.5} className="animate-spin" />}
          {submitLabel}
        </button>
      </div>
    </form>
  );
}

// ---------------------------------------------------------------------------
// Row in the people table
// ---------------------------------------------------------------------------

function PersonRow({
  person,
  onEdit,
  onDelete,
}: {
  person: Person;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <div
      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 px-4 sm:px-5 py-3.5 sm:py-3 border-b last:border-b-0 transition-colors ease-unslop duration-150 hover:bg-[var(--bg-raised)]"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="min-w-0 flex-1">
        <div className="text-[14px] font-medium break-words sm:truncate" style={{ color: 'var(--text-primary)' }}>
          {person.name}
        </div>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-0.5 text-[12px]" style={{ color: 'var(--text-muted)' }}>
          <span className="break-all sm:break-normal sm:truncate">{person.email}</span>
          {person.role && (
            <span
              className="inline-block px-1.5 py-0.5 rounded-[4px] text-[11px] shrink-0"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              {person.role}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center justify-end gap-1.5 sm:gap-1 shrink-0">
        {!confirmDelete ? (
          <>
            <button
              onClick={onEdit}
              className="min-h-[40px] min-w-[40px] sm:min-h-[32px] sm:min-w-[32px] rounded-[8px] flex items-center justify-center transition-[background-color,color,transform] ease-unslop duration-150 active:scale-[0.98] hover:bg-[var(--bg-raised)]"
              style={{ color: 'var(--text-muted)' }}
              aria-label="Edit"
            >
              <Pencil size={15} strokeWidth={1.5} />
            </button>
            <button
              onClick={() => setConfirmDelete(true)}
              className="min-h-[40px] min-w-[40px] sm:min-h-[32px] sm:min-w-[32px] rounded-[8px] flex items-center justify-center transition-[background-color,color,transform] ease-unslop duration-150 active:scale-[0.98] hover:bg-[var(--negative-soft)]"
              style={{ color: 'var(--text-muted)' }}
              aria-label="Delete"
            >
              <Trash2 size={15} strokeWidth={1.5} />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => {
                onDelete();
                setConfirmDelete(false);
              }}
              className="min-h-[40px] sm:min-h-[30px] px-3 sm:px-2.5 rounded-[8px] text-[12px] sm:text-[11px] font-medium transition-[opacity,transform] ease-unslop duration-150 active:scale-[0.98]"
              style={{ backgroundColor: 'var(--negative-soft)', color: 'var(--negative)' }}
            >
              Confirm
            </button>
            <button
              onClick={() => setConfirmDelete(false)}
              className="min-h-[40px] sm:min-h-[30px] px-3 sm:px-2.5 rounded-[8px] border text-[12px] sm:text-[11px] transition-[background-color,transform] ease-unslop duration-150 active:scale-[0.98] hover:bg-[var(--bg-raised)]"
              style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}
            >
              Cancel
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export function PeopleView() {
  const [people, setPeople] = useState<Person[]>([]);
  const [loading, setLoading] = useState(true);
  const [dbError, setDbError] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Real-time listener
  useEffect(() => {
    const unsubscribe = onPeopleChanged(
      (list) => {
        setPeople(list);
        setLoading(false);
      },
      (err) => {
        setDbError(err.message);
        setLoading(false);
      },
    );
    return unsubscribe;
  }, []);

  const handleAdd = async (data: PersonInput) => {
    await addPerson(data);
    setShowAddForm(false);
  };

  const handleUpdate = async (data: PersonInput) => {
    if (!editingId) return;
    await updatePerson(editingId, data);
    setEditingId(null);
  };

  const handleDelete = async (id: string) => {
    await deletePerson(id);
  };

  const editingPerson = editingId ? people.find((p) => p.id === editingId) : null;

  return (
    <div className="animate-enter space-y-5 sm:space-y-6 min-w-0">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="min-w-0">
          <h1
            className="text-[22px] sm:text-[28px] font-medium tracking-[-0.02em] text-balance"
            style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
          >
            People
          </h1>
          <p className="mt-1 text-[13px] sm:text-[14px]" style={{ color: 'var(--text-muted)' }}>
            Synced in real-time across devices via Firebase.
          </p>
        </div>

        {!showAddForm && !editingId && (
          <button
            onClick={() => setShowAddForm(true)}
            className="min-h-[44px] sm:min-h-[38px] w-full sm:w-auto justify-center px-4 sm:px-3.5 rounded-[8px] text-[13px] sm:text-[12px] font-medium flex items-center gap-1.5 transition-[opacity,transform] ease-unslop duration-150 active:scale-[0.98] hover:opacity-90 shrink-0"
            style={{
              backgroundColor: 'var(--btn-primary-bg)',
              color: 'var(--btn-primary-fg)',
            }}
          >
            <Plus size={15} strokeWidth={1.5} />
            Add person
          </button>
        )}
      </div>

      {/* Add form */}
      {showAddForm && (
        <PersonForm
          onSubmit={handleAdd}
          onCancel={() => setShowAddForm(false)}
          submitLabel="Add"
        />
      )}

      {/* Edit form */}
      {editingPerson && (
        <PersonForm
          initial={{
            name: editingPerson.name,
            email: editingPerson.email,
            role: editingPerson.role,
          }}
          onSubmit={handleUpdate}
          onCancel={() => setEditingId(null)}
          submitLabel="Save"
        />
      )}

      {/* Error */}
      {dbError && (
        <div
          className="flex items-center gap-2 rounded-[10px] px-3.5 py-3 text-[13px]"
          style={{ backgroundColor: 'var(--negative-soft)', color: 'var(--negative)' }}
        >
          <AlertCircle size={16} strokeWidth={1.5} className="shrink-0" />
          <span className="break-words">{dbError}</span>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="flex items-center justify-center py-16" style={{ color: 'var(--text-muted)' }}>
          <Loader2 size={20} strokeWidth={1.5} className="animate-spin" />
        </div>
      )}

      {/* Empty state */}
      {!loading && !dbError && people.length === 0 && (
        <div
          className="rounded-[12px] border p-6 sm:p-10 md:py-12 flex flex-col items-center gap-3 text-center"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-hairline)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <Users size={28} strokeWidth={1.5} style={{ color: 'var(--text-muted)' }} />
          <p className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
            No people records yet.
          </p>
          <button
            onClick={() => setShowAddForm(true)}
            className="min-h-[44px] px-4 rounded-[8px] text-[13px] font-medium transition-[background-color,transform] ease-unslop duration-150 active:scale-[0.98] hover:bg-[var(--bg-raised)]"
            style={{ color: 'var(--accent)' }}
          >
            Add the first person
          </button>
        </div>
      )}

      {/* People list */}
      {!loading && people.length > 0 && (
        <div
          className="rounded-[12px] border overflow-hidden"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-hairline)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          {people.map((person) => (
            <PersonRow
              key={person.id}
              person={person}
              onEdit={() => { setEditingId(person.id!); setShowAddForm(false); }}
              onDelete={() => handleDelete(person.id!)}
            />
          ))}
        </div>
      )}

      {/* Record count */}
      {!loading && people.length > 0 && (
        <p className="text-[12px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
          {people.length} record{people.length !== 1 ? 's' : ''} in preparation/people
        </p>
      )}
    </div>
  );
}
