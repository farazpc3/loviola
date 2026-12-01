const tomanFormatter = new Intl.NumberFormat('fa-IR');

export function formatToman(amount: number) {
  return `${tomanFormatter.format(amount)} تومان`;
}
