export const getGroupsController = async (data) => {
    return data.map(({ GroupDetail }) => {
        return {
            groupDetail: JSON.parse(GroupDetail) || []
        };
    })[0].groupDetail;
};
