export const READ_ANNOTATIONS = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: true,
};

export function writeAnnotations({ destructive = false } = {}) {
  return {
    readOnlyHint: false,
    destructiveHint: destructive,
    idempotentHint: !destructive,
    openWorldHint: true,
  };
}

export function assertWriteExecution(input, label) {
  if (input.confirm !== true) throw new Error(`${label}: confirme explicitamente a entidade e envie confirm=true.`);
  return input.execute === true;
}

export function writeSchema(z, shape, description) {
  return z.object({
    ...shape,
    confirm: z.literal(true).describe(`Confirma que a alteração deve ser aplicada em ${description}.`),
    execute: z.boolean().default(false).describe('Use true para aplicar. Com false, executa somente validateOnly/preview.'),
    reason: z.string().min(3).optional().describe('Motivo operacional da alteração.'),
  });
}
