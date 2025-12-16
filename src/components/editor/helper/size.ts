export const convertMMToPx = (mm: number | string) => {
  return parseFloat(
    (parseFloat(mm.toString().replace("mm", "")) / 0.264583).toString()
  ).toFixed(2);
};

export const convertPxToMM = (px: number) => {
  return parseFloat((px * 0.264583).toString()).toFixed(2);
};
