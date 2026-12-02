# Test cases

| ID | Preconditions | Action | Expected |
|---|---|---|---|
| API-01 | Valid demo user | POST login | 200 and token |
| API-02 | Empty body | POST login | 400 and validation fields |
| API-03 | Unique user | Create, read, update, delete | 201, 200, 200, 200 |
| API-04 | Existing email | Create duplicate | 400 |
| API-05 | No token / non-admin | Create product | 401 / 403 |
| WEB-01 | Standard demo user | Checkout backpack | Order confirmation |
| WEB-02 | Locked demo user | Login | Locked-out error |

Execution status: not yet verified in this document.
