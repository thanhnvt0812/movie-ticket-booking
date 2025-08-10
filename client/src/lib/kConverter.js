const kConverter = (number) => {
  if (number >= 1000) return `${(number / 1000).toFixed(1)}k`;
  return number;
};

export default kConverter;
