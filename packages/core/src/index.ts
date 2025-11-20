export const noop = (...args: unknown[]) => {
  void args;
  return undefined;
};
