import {
    getDocumentBff,
    getDocumentGroupBff,
    getDocumentRelationBff,
    getDocumentTypeBff,
    handleDocumentBff,
    handleDocumentGroupBff,
    handleDocumentRelationBff,
    handleDocumentTypeBff
} from '../controller/document';
import { post } from '../fetch';
import {
    getDocumentGroupUrl,
    getDocumentRelationUrl,
    getDocumentTypeUrl,
    getDocumentUrl,
    handleDocumentGroupUrl,
    handleDocumentRelationUrl,
    handleDocumentTypeUrl,
    handleDocumentUrl,
    handleSaveDocumentUrl
} from '../routes/urls';
import { getCommonKeys } from '../utils';

export const getDocument = async ({ groupId, relationId }) => {
    const { result } = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${getDocumentUrl}`,
        {
            ...getCommonKeys(),
            groupId,
            relationId
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return getDocumentBff(result);
};

export const handleDocument = async ({
    name,
    format,
    groupId = null,
    typeId = null,
    relationId,
    host,
    linkUrl,
    isDeleted = null,
    id = null
}) => {
    const result = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${handleDocumentUrl}`,
        {
            ...getCommonKeys(),
            name,
            format,
            groupId,
            typeId,
            relationId,
            host,
            linkUrl,
            isDeleted,
            id
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return handleDocumentBff(result);
};

export const saveDocument = async ({ documentBase64 }) => {
    const result = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${handleSaveDocumentUrl}`,
        {
            ...getCommonKeys(),
            documentBase64
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return handleDocumentBff(result);
};

export const getDocumentGroup = async ({ groupId = null }) => {
    const { result } = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${getDocumentGroupUrl}`,
        {
            ...getCommonKeys(),
            groupId
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return getDocumentGroupBff(result);
};

export const handleDocumentGroup = async ({ name, groupId = null, isDeleted = null }) => {
    const result = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${handleDocumentGroupUrl}`,
        {
            ...getCommonKeys(),
            name,
            groupId,
            isDeleted
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return handleDocumentGroupBff(result);
};

export const getDocumentType = async ({ typeId = null }) => {
    const { result } = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${getDocumentTypeUrl}`,
        {
            ...getCommonKeys(),
            typeId
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return getDocumentTypeBff(result);
};

export const handleDocumentType = async ({
    name,
    typeId = null,
    multiImportStatus = null,
    format = null,
    isDeleted = null
}) => {
    const result = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${handleDocumentTypeUrl}`,
        {
            ...getCommonKeys(),
            name,
            typeId,
            multiImportStatus,
            format,
            isDeleted
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return handleDocumentTypeBff(result);
};

export const getDocumentRelation = async ({ groupId }) => {
    const { result } = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${getDocumentRelationUrl}`,
        {
            ...getCommonKeys(),
            groupId
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return getDocumentRelationBff(result);
};

export const handleDocumentRelation = async ({
    groupId,
    typeId,
    isDeleted = null
}) => {
    const result = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${handleDocumentRelationUrl}`,
        {
            ...getCommonKeys(),
            groupId,
            typeId,
            isDeleted
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return handleDocumentRelationBff(result);
}; 