import {
    getDocumentController,
    getDocumentGroupController,
    getDocumentRelationController,
    getDocumentTypeController,
    handleDocumentController,
    handleDocumentGroupController,
    handleDocumentRelationController,
    handleDocumentTypeController
} from '../controllers/document';
import { authHeader, config } from '../utils/constants';
import { post } from '../utils/fetch';
import { getCommonKeys } from '../utils/getCommonKeys';
import {
    getDocumentUrl,
    handleDocumentUrl,
    handleSaveDocumentUrl
} from '../utils/urls';

export const getDocument = async ({ ...params }) => {
    const { result } = await post(
        `${config.API_URL}${getDocumentUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...authHeader
        }
    );

    return getDocumentController(result);
};

export const handleDocument = async ({
    ...params
}) => {
    const result = await post(
        `${config.API_URL}${handleDocumentUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...authHeader
        }
    );

    return handleDocumentController(result);
};

export const saveDocument = async ({ ...params }) => {
    const result = await post(
        `${config.API_URL}${handleSaveDocumentUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...authHeader
        }
    );

    return handleDocumentController(result);
};

export const getDocumentGroup = async ({ ...params }) => {
    const { result } = await post(
        `${config.API_URL}${getDocumentUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...authHeader
        }
    );

    return getDocumentGroupController(result);
};

export const handleDocumentGroup = async ({ ...params }) => {
    const result = await post(
        `${config.API_URL}${handleDocumentUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...authHeader
        }
    );



    return handleDocumentGroupController(result);
};

export const getDocumentType = async ({ ...params }) => {
    const { result } = await post(
        `${config.API_URL}${getDocumentUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...authHeader
        }
    );

    return getDocumentTypeController(result);
};

export const handleDocumentType = async ({
    ...params
}) => {
    const result = await post(
        `${config.API_URL}${handleDocumentUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...authHeader
        }
    );

    return handleDocumentTypeController(result);
};

export const getDocumentRelation = async ({ ...params }) => {
    const { result } = await post(
        `${config.API_URL}${getDocumentUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...authHeader
        }
    );

    return getDocumentRelationController(result);
};

export const handleDocumentRelation = async ({
    ...params
}) => {
    const result = await post(
        `${config.API_URL}${handleDocumentUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...authHeader
        }
    );

    return handleDocumentRelationController(result);
}; 