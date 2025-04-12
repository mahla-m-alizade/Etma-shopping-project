export const getDocumentController = async (data) => {
    return data?.map(({ ID, GroupId, RelationID, DocumentDetail }) => ({
        id: ID,
        groupId: GroupId,
        relationId: RelationID,
        documentDetail: DocumentDetail ? JSON.parse(DocumentDetail) : []
    }));
};


export const handleDocumentController = async (data) => {
    return data?.result[0];
};

export const getDocumentGroupController = async (data) => {
    return data?.map(({ ID, GroupId, RelationID, DocumentDetail }) => ({
        id: ID,
        groupId: GroupId,
        relationId: RelationID,
        documentDetail: DocumentDetail ? JSON.parse(DocumentDetail) : []
    }));
};

export const handleDocumentGroupController = async (data) => {
    console.log('data handleDocumentGroup ======> ' , data );

    return data?.result[0];
};

export const getDocumentTypeController = async (data) => {
    return data?.map(({ ID, GroupId, RelationID, DocumentDetail }) => ({
        id: ID,
        groupId: GroupId,
        relationId: RelationID,
        documentDetail: DocumentDetail ? JSON.parse(DocumentDetail) : []
    }));
};

export const handleDocumentTypeController = async (data) => {
    return data?.result[0];
};

export const getDocumentRelationController = async (data) => {
    return data?.map(({ ID, GroupId, RelationID, DocumentDetail }) => ({
        id: ID,
        groupId: GroupId,
        relationId: RelationID,
        documentDetail: DocumentDetail ? JSON.parse(DocumentDetail) : []
    }));
};

export const handleDocumentRelationController = async (data) => {
    return data?.result[0];
};