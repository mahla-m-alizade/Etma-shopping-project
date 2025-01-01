auth flow:
act1: just send massage
act2: send auth massage
act3: authorization
required: code + id + phoneNumber

{
    "status": "DONE",
    "result": [
        {
            "Status": 1,
            "Msg": "رمز معتبر می باشد",
            "ID": null,
            "RequestBody": "[{\"ID\":5,\"Datetime\":\"2024-09-28T10:16:30.527\",\"AppToken\":\"FC7501D5-23CC-4BC7-BB6B-93F3A00076D0\",\"AccountToken\":\"B81273F4-026B-4AEC-A876-BE8FB8013718\",\"Mobile\":\"09306885720\",\"IsDeleted\":0,\"ExpireDatetime\":\"2025-01-31T10:14:13.627\"}]"
        }
    ]
}


SpGetProductList
act 1: products
act 2: user Products
required: appToken