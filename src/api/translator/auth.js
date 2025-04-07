export const sendMessageTranslator = ({ phoneNumber, message, id, param, userID }) => ({
    accountToken: null,
    actcode: 1,
    mobile: phoneNumber,
    message: message || messages.successfulMessage,
    typeMessage: 1,
    deviceType: 1,
    idSelected: id
});

export const getCodeTranslator = ({ phoneNumber, id, param, userID }) => {
    return {
        accountToken: null,
        actcode: 2,
        mobile: phoneNumber,
        message: messages.getCode,
        typeMessage: 1,
        deviceType: 1,
        idSelected: id,
        param,
        userID
    };
};

export const getTokenTranslator = ({ phoneNumber, id, otp }) => ({
    accountToken: null,
    actcode: 3,
    mobile: phoneNumber,
    message: messages.getToken,
    typeMessage: 1,
    deviceType: 1,
    idSelected: id,
    param: otp,
    UserID: 0
}); 