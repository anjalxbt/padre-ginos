const intl = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
export const prizeConverter = (prize) => intl.format(prize);
export default function useCurrencry(prize) {
  return prizeConverter(prize);
}
