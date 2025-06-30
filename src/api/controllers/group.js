export const getGroupsController = async (data) => {
    // Handle cases where data might be undefined/null
    if (!data || !Array.isArray(data) || data.length === 0) {
        return [];
    }

    try {
        const result = data.map(({ GroupDetail }) => {
            return {
                groupDetail: JSON.parse(GroupDetail || '[]') || []
            };
        })[0]?.groupDetail;

        return result || [];
    } catch (error) {
        console.error('Error parsing group data:', error);
        return [];
    }
};
