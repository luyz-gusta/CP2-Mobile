const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function onlyDigits(input) {
  return String(input ?? '').replace(/\D+/g, '');
}

export function formatBRLFromInput(rawInput) {
  const digits = onlyDigits(rawInput);
  if (!digits) return '';
  return brlFormatter.format(Number(digits) / 100);
}

export function toCentavos(formatted) {
  const digits = onlyDigits(formatted);
  return digits ? Number(digits) : 0;
}
