# Project Documentation

## Input Types

The following input types are supported by the system:

1. **Short Text**
2. **Long Text**
3. **Number**
4. **Date**
5. **Color**
6. **Single Choice Option**
7. **Multiple Choice Option**
8. **Image**
9. **Video**
10. **Voice**

---

## Authentication Flow

The authentication process involves the following steps:

1. **Act 1**: Send a message.
2. **Act 2**: Send an authentication message.
3. **Act 3**: Authorization.

### Required Parameters:

- **Code**
- **ID**
- **PhoneNumber**

### Example Response:

```json
{
    "status": "DONE",
    "result": [
        {
            "Status": 1,
            "Msg": "رمز معتبر می باشد",
            "ID": null,
            "RequestBody": "[{"ID":5,"Datetime":"2024-09-28T10:16:30.527","AppToken":"FC7501D5-23CC-4BC7-BB6B-93F3A00076D0","AccountToken":"B81273F4-026B-4AEC-A876-BE8FB8013718","Mobile":"09306885720","IsDeleted":0,"ExpireDatetime":"2025-01-31T10:14:13.627"}]"
        }
    ]
}
```

---

## Stored Procedures

### 1. **SpGetProductList**

- **Actions**:
  - Fetch products.
  - Fetch user-specific products.
- **Required Parameter**: `appToken`
- **Expected Output**:
  - `statusApproach`
  - `statusSeller`

### 2. **SpInsertEditProduct**

- Users can only edit the last two steps when in edit mode.

### 3. **SpGetAddress**

- Returns a single address.

---

This document provides an overview of the key features, flows, and API responses
for the project. For further details, refer to the project specifications or
contact the development team.
