# Security Specification — Praneeth's Web Sheet

## 1. Data Invariants
1. **Default Deny**: Any path not explicitly matched is denied for all reads and writes.
2. **Verified Identity**: All writes (and privileged reads) require `request.auth != null` and `request.auth.token.email_verified == true`.
3. **Bootstrapped Admin & DB-Backed RBAC**: Administrator access is granted ONLY if `exists(/databases/$(database)/documents/admins/$(request.auth.uid))` OR the verified token email matches `gurureddy630@gmail.com`. No client-supplied `role` or `isAdmin` field is trusted on `/users/{userId}`.
4. **PII Isolation**: Raw member emails are stored strictly inside `/users/{userId}/private/info`, never inside `/users/{userId}`. Only the owner and admins can read `/users/{userId}/private/info`.
5. **Owner Scoping & Progress Isolation**: A member can only read, create, update, or delete their own `/users/{userId}/progress/{deckKey}` documents. Their parent `/users/{userId}` document must exist and have `status == 'active'` (or caller is admin) to write progress.
6. **Immutability & Strict Timestamps**: `uid`, `ownerId`, `deckKey`, and `createdAt` cannot be modified after creation. `createdAt`, `updatedAt`, and `lastSeenAt` must equal `request.time`.
7. **Status Integrity**: Non-admin users cannot promote themselves from `'pending'` or `'blocked'` to `'active'`. Only admins can change another user's `status`.
8. **Bounded Arrays & Keys**: All string fields have strict `.size()` bounds. `itemIds` on progress decks is bounded to `<= 2500` items with element-type verification on index `0`. Every `create` uses `hasAll()` + `hasOnly()`; every `update` uses `affectedKeys().hasOnly()`.

## 2. Adversarial ("Dirty Dozen") Payloads Expected to Return `PERMISSION_DENIED`
1. **Unauthenticated read of `/users/u1`**: No `request.auth` -> denied.
2. **Cross-user PII read**: User `u2` calls `get(/users/u1/private/info)` -> denied.
3. **Cross-user progress write**: User `u2` writes `/users/u1/progress/main` -> denied.
4. **Self-assigned admin**: User `u1` creates `/admins/u1` -> denied.
5. **Self-unblock**: Blocked user `u1` updates `/users/u1` with `{ status: 'active' }` -> denied.
6. **Shadow/ghost field injection**: User `u1` creates `/users/u1` with extra `{ role: 'admin' }` -> denied by `hasOnly()`.
7. **Unverified admin email spoof**: Token `{ email: 'gurureddy630@gmail.com', email_verified: false }` calls `list(/users)` -> denied.
8. **Fake client timestamp**: User `u1` updates `/users/u1/progress/main` with `updatedAt: 2099-01-01` -> denied (`!= request.time`).
9. **Oversized ID poisoning**: Write to `/users/<200-char-id>` -> denied by `isValidId()`.
10. **Unbounded array poisoning**: Write `itemIds` with `2501` entries -> denied by `size() <= 2500`.
11. **Type poisoning on update**: Update `totalMastered: "lots"` -> denied by `isValidUserProfile()`.
12. **Non-admin modifying `/appConfig/settings`**: User `u2` updates `requireApproval: false` -> denied.
