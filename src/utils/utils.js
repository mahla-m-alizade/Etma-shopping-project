export function categorySlice(data, step, parentId) {
  return data?.filter(
    (item) =>
      item.step === step &&
      item.parentId === parentId
  );
}

export function toggleItem(arr, item) {
  const set = new Set(arr);
  if (set.has(item)) {
    set.delete(item);
  } else {
    set.add(item);
  }
  return Array.from(set);
}

export function generatePaginationArray(n) {
  const arr = [];
  for (let i = 1; i <= n; i++) {
    arr.push(i);
  }
  return arr;
}