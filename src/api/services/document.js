import { AUTH_HEADER, config } from '../configs/constants';
import {
    getDocumentUrl,
    handleDocumentUrl,
    handleSaveDocumentUrl
} from '../configs/urls';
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
import { post } from '../utils/fetch';
import { getCommonKeys } from '../utils/getCommonKeys';

export const getDocument = async ({ ...params }) => {
    const { result } = await post(
        `${config.API_URL}${getDocumentUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...AUTH_HEADER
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
            ...AUTH_HEADER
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
            ...AUTH_HEADER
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
            ...AUTH_HEADER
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
            ...AUTH_HEADER
        }
    );

    console.log(' result handleDocumentGroup ===> ' , result );
    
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
            ...AUTH_HEADER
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
            ...AUTH_HEADER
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
            ...AUTH_HEADER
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
            ...AUTH_HEADER
        }
    );

    return handleDocumentRelationController(result);
}; 