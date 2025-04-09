export const getCategoriesController = async (data) => {

    const categoryData = data?.result?.map(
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
        iconLink: IconLink,
        title: Name,
        orderBy: OrderBy,
        parentId: ParentID,
        profileFormId: ProfileFormID,
        step: Step
      })
    );
  
    return categoryData;
  };