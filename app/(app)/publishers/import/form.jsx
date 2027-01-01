'use client';
import { useActionState } from 'react';
export default function ImportForm({ action }) {
  const [r, submit, busy] = useActionState(action, null);
  return (
    <form action={submit}>
      <p><input type="file" name="file" accept=".csv,.tsv,.txt" required /></p>
      <p className="row"><button name="mode" value="check" disabled={busy}>Check file</button>
        <button name="mode" value="import" disabled={busy}>Import valid rows</button></p>
      {busy && <p>Working…</p>}
      {r?.message && <p role="status">{r.message}</p>}
      {r?.errors?.length > 0 && <ul>{r.errors.map((e) => <li key={e}>{e}</li>)}</ul>}
    </form>
  );
}
