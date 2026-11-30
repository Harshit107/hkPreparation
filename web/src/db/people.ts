import {
  ref,
  push,
  set,
  update,
  remove,
  onValue,
  type DatabaseReference,
  type Unsubscribe,
} from 'firebase/database';
import { rtdb } from '../firebase';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface Person {
  id?: string;
  name: string;
  email: string;
  role?: string;
  createdAt: number;
  updatedAt: number;
}

export type PersonInput = Omit<Person, 'id' | 'createdAt' | 'updatedAt'>;

// ---------------------------------------------------------------------------
// Paths — all data lives under preparation/people
// ---------------------------------------------------------------------------

const PEOPLE_PATH = 'preparation/people';

function peopleRef(): DatabaseReference {
  return ref(rtdb, PEOPLE_PATH);
}

function personRef(id: string): DatabaseReference {
  return ref(rtdb, `${PEOPLE_PATH}/${id}`);
}

// ---------------------------------------------------------------------------
// Write operations
// ---------------------------------------------------------------------------

/** Create a new person record. Returns the generated key. */
export async function addPerson(data: PersonInput): Promise<string> {
  const newRef = push(peopleRef());
  const now = Date.now();
  await set(newRef, {
    ...data,
    createdAt: now,
    updatedAt: now,
  });
  return newRef.key!;
}

/** Update fields on an existing person record. */
export async function updatePerson(
  id: string,
  data: Partial<PersonInput>,
): Promise<void> {
  await update(personRef(id), {
    ...data,
    updatedAt: Date.now(),
  });
}

/** Delete a person record by id. */
export async function deletePerson(id: string): Promise<void> {
  await remove(personRef(id));
}

// ---------------------------------------------------------------------------
// Real-time listener
// ---------------------------------------------------------------------------

/**
 * Subscribe to all people records. The callback fires immediately with the
 * current snapshot and again whenever data changes on any device.
 *
 * Returns an unsubscribe function — call it when the component unmounts.
 */
export function onPeopleChanged(
  callback: (people: Person[]) => void,
  onError?: (err: Error) => void,
): Unsubscribe {
  return onValue(
    peopleRef(),
    (snapshot) => {
      const val = snapshot.val() as Record<string, Omit<Person, 'id'>> | null;
      if (!val) {
        callback([]);
        return;
      }
      const list: Person[] = Object.entries(val).map(([key, record]) => ({
        id: key,
        ...record,
      }));
      // Sort newest first
      list.sort((a, b) => b.createdAt - a.createdAt);
      callback(list);
    },
    (error) => {
      if (onError) onError(error);
    },
  );
}
