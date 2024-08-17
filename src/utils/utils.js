export function categorySlice(data, step, parentId) {
  return data?.filter(
    (item) =>
      item.step === step &&
      item.parentId === parentId
  );
}