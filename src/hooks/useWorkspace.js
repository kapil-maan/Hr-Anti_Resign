import { useState, useEffect, useCallback } from 'react';
import { hrApi } from "../api/hrApi.js";
export function useWorkspace() {
  const [data, setData] = useState(null),
    [error, setError] = useState(''),
    [notice, setNotice] = useState(''),
    [busy, setBusy] = useState(false);
  const refresh = useCallback(async () => {
    try {
      setData(await hrApi.overview());
      setError('');
    } catch (e) {
      setError(e.message);
    }
  }, []);
  useEffect(() => {
    refresh();
  }, [refresh]);
  async function action(task, success, refreshAfter = true) {
    setBusy(true);
    setNotice('');
    try {
      const result = await task();
      if (success) setNotice(success);
      if (refreshAfter) await refresh();
      return result;
    } catch (e) {
      setNotice(e.message);
      return null;
    } finally {
      setBusy(false);
    }
  }
  return {
    data,
    error,
    notice,
    busy,
    refresh,
    action,
    clearNotice: () => setNotice('')
  };
}
