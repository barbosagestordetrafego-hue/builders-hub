export function ok(data) {
  return { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }], structuredContent: data };
}

export function fail(error) {
  return { isError: true, content: [{ type: 'text', text: error instanceof Error ? error.message : String(error) }] };
}

export function safe(handler) {
  return async (input) => {
    try { return ok(await handler(input)); } catch (error) { return fail(error); }
  };
}

export function number(value) {
  const parsed = Number(value || 0);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function microsToCurrency(value) {
  return number(value) / 1_000_000;
}

export function cleanCustomerId(value) {
  return String(value || '').replace(/[^0-9]/g, '');
}
