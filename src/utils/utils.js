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

export function replaceArrayValue(arr, newValue, oldValue) {
  let newArray = [...arr];

  if (!oldValue) {
    newArray.push(newValue);
  } else {
    newArray.map((item) => item === oldValue ? newValue : item)
  }
  return newArray;
}

export const isEffectiveInPriceProductParameter = (filters, isEffective) => {
  return filters?.filter(
    ({ EffectiveInPrice }) => EffectiveInPrice === isEffective
  )
}


