export function categorySlice(data, step, parentId) {
  const slicedCategory = data?.filter(
    (item) => item.step === step && item.parentId === parentId
  );
  return slicedCategory;
}

// export function categorySlice(data, step ) {
//   const slicedCategory = data?.filter(
//     (item) => item.step === step 
//   );
//   return slicedCategory;
// }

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
    newArray.map((item) => (item === oldValue ? newValue : item));
  }
  return newArray;
}

export const isEffectiveInPriceProductParameter = (filters, isEffective) => {
  return filters?.filter(
    ({ EffectiveInPrice }) => EffectiveInPrice === isEffective
  );
};

export const toggleValueByTypeInput = (value, currentValues, typeInput) => {
  let valuesArray = JSON.parse(currentValues);
  switch (typeInput) {
    case 1: // متن کوتاه (Short text)
      return String(value);
    case 2: // متن بلند (Long text)
      return String(value);
    case 3: // عدد (Number)
      return Number(value);
    case 4: // تاریخ (Date)
      return new Date(value).toISOString();
    case 5: // رنگ (Color)
      return value; // Assuming hex color like '#ff5733'
    case 6: // انتخابی تک گزینه ای (Single Select)
      // For single select, replace the entire array with the selected value
      return JSON.stringify([value]);
    case 7: // انتخابی چند گزینه ای (Multi Select)
      // For multi-select, toggle the value in the array
      if (valuesArray.includes(value)) {
        // Remove the value if it exists
        valuesArray = valuesArray.filter((item) => item !== value);
      } else {
        // Add the value if it doesn't exist
        valuesArray.push(value);
      }
      return JSON.stringify(valuesArray);
    case 9: // ویدیو (Video)
      return value; // Assuming URL or file path as a string
    case 10: // صوت (Audio)
      return value; // Assuming URL or file path as a string
    default:
      return currentValues;
  }
};



export function amountFormatter(number) {
  if (number === '' || number === null || number === undefined) return '';
  const numberString = number.toString().replace(/,/g, '');
  return numberString.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export function textShortener(str, num) {
  if (str?.length > num) {
    return str?.slice(0, num) + '...';
  }
  return str;
}

export function textFilterArray(arr, num) {
  if (arr) {
    return arr?.filter(
      (item) => item.SelectedValues?.split(/\s+/).length < num
    );
  }
  return arr;
}

export function amountParser(number) {
  return number.toLocaleString('en-US');
}

export function toggleId(array, id) {
  const index = array.indexOf(id);
  if (index === -1) {
    array.push(id);
  } else {
    array.splice(index, 1);
  }

  return array;
}

export function updateFinalArrayByIds({ ids, id, prev }) {
  const hasCommonIds = prev.some((item) => ids.includes(item));
  if (hasCommonIds) {
    const filteredPrev = prev.filter((item) => !ids.includes(item));
    return [...filteredPrev, id];
  }
  return [...prev, id];
}


export const getOrCreateControlID = () => {
  // Check if we're on the client side and localStorage is available
  if (typeof window === 'undefined' || !window.localStorage) {
    // Return a fallback ID for server-side rendering
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  }

  const storageKey = 'userControlID';
  let controlID = localStorage.getItem(storageKey);

  if (!controlID) {
    controlID =
      Math.random().toString(36).substring(2) + Date.now().toString(36);
    localStorage.setItem(storageKey, controlID);
  }

  return controlID;
};