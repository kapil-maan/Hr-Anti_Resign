/** Serialize writes without poisoning later work after a failed operation. */
export function createWriteQueue() {
  let queue = Promise.resolve();
  return (operation) => {
    const result = queue.then(operation);
    queue = result.catch(() => {});
    return result;
  };
}
