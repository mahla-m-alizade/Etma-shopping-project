<<<<<<< HEAD
import { messages } from "../utils/constants";

export const sendMessageTranslator = ({ phoneNumber, message, id, param, userID }) => ({
    accountToken: null,
    actcode: 1,
    mobile: phoneNumber,
    message: message || messages.successfulMessage,
    typeMessage: 1,
    deviceType: 1,
    idSelected: id
});

export const getCodeTranslator = ({ phoneNumber, message, id }) => {
    return {
        actcode: 2,
        mobile: phoneNumber,
        message: message || messages.getCode,
        typeMessage: 1,
        deviceType: 1,
        idSelected: null,
        param: null,
        userID: 0
    };
};

export const getTokenTranslator = ({ phoneNumber, message, id, otp }) => ({
    accountToken: null,
    actcode: 3,
    mobile: phoneNumber,
    message: message || messages.getToken,
    typeMessage: 1,
    deviceType: 1,
    idSelected: id,
    param: otp,
    UserID: 0
=======
import { messages } from "../utils/constants";

export const sendMessageTranslator = ({ phoneNumber, message, id, param, userID }) => ({
    accountToken: null,
    actcode: 1,
    mobile: phoneNumber,
    message: message || messages.successfulMessage,
    typeMessage: 1,
    deviceType: 1,
    idSelected: id
});

export const getCodeTranslator = ({ phoneNumber, message, id }) => {
    return {
        actcode: 2,
        mobile: phoneNumber,
        message: message || messages.getCode,
        typeMessage: 1,
        deviceType: 1,
        idSelected: null,
        param: null,
        userID: 0
    };
};

export const getTokenTranslator = ({ phoneNumber, message, id, otp }) => ({
    accountToken: null,
    actcode: 3,
    mobile: phoneNumber,
    message: message || messages.getToken,
    typeMessage: 1,
    deviceType: 1,
    idSelected: id,
    param: otp,
    UserID: 0
>>>>>>> cc2f1a1 (first commit-first branch)
}); 