export const getBusinessController = async (data) => {

    return data?.result?.map(({ Name, IconLink, Link, Type, Datetime, ID }) => {
        return {
            backGround: 'bg-primary',
            imgSrc: IconLink || '/images/businessCard/phone.png',
            title: Name || 'Unknown',
            navigateTo: Link,
            dateTime: Datetime,
            id: ID,
            name: Name,
            type: Type
        };
    });
};