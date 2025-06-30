export const getCategoriesController = async (data) => {
  // Handle cases where data might be undefined/null
  if (!data || !Array.isArray(data)) {
    return [];
  }

  const categoryData = data.map(
    ({
      ID,
      BusinessID,
      Datetime,
      IconLink,
      IsDeleted,
      Name,
      OrderBy,
      ParentID,
      ProfileFormID,
      Step
    }) => ({
      id: ID,
      businessId: BusinessID,
      iconLink: IconLink || '',
      title: Name || 'عنوان پیدا نشد',
      orderBy: OrderBy || 0,
      parentId: ParentID || null,
      profileFormId: ProfileFormID || null,
      step: Step || 1
    })
  );

  return categoryData || [];
};