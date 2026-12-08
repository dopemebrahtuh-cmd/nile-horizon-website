# Firestore Security Specification — Nile Horizon General Trading PLC

## 1. Data Invariants
1. **Default Deny**: All unspecified paths deny read and write (`allow read, write: if false;`).
2. **Moderation Gate**: Every newly created `/reviews/{reviewId}` document MUST have `status == 'pending'`. Clients can NEVER self-approve a review.
3. **Zero PII on Public Documents**: `/reviews/{reviewId}` contains zero email addresses or phone numbers. Optional verification emails live strictly inside `/reviews/{reviewId}/private/contact` and are gated by the Master Gate `get()` on the parent review.
4. **Verified Identity**: All writes require `request.auth != null && request.auth.token.email_verified == true`.
5. **Immutability**: `authorUid` and `createdAt` cannot be modified after creation. Admins moderating a review may ONLY change `status` and `updatedAt` (they cannot alter the reviewer's rating or comment).
6. **Temporal Integrity**: `createdAt == request.time` on create; `updatedAt == request.time` on create and update.
7. **Strict Key Allowlists**: Every document creation requires exact `hasAll` + `hasOnly` keys to block shadow/ghost fields.
8. **Admin Bootstrapping**: Verified owner email `dopemebrahtuh@gmail.com` (`email_verified == true`) OR trusted `/admins/{uid}` document lookup.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Fail with PERMISSION_DENIED)
1. **Unauthenticated Create**: Anonymous visitor tries to create `/reviews/rev1`.
2. **Unverified Email Create**: User with `email_verified: false` tries to create `/reviews/rev1`.
3. **Self-Approval State Shortcut**: Verified user creates `/reviews/rev1` with `status: "approved"`.
4. **Identity Spoofing**: User A creates `/reviews/rev1` with `authorUid: "userB"`.
5. **Shadow / Ghost Field Injection**: User creates `/reviews/rev1` including extra field `isVerified: true` or `email: "leak@x.com"`.
6. **Out-of-Range Rating**: User submits `rating: 7`, `rating: 0`, or `rating: 4.5` (non-integer).
7. **Oversized Comment / Resource Poisoning**: User submits a 5,000-char `comment` or 300-char document ID `{reviewId}`.
8. **Backdated Timestamp**: User creates `/reviews/rev1` with client timestamp instead of `request.time`.
9. **Pending Review Scraping**: Public visitor or User B calls `get` or `list` on `/reviews` where `status == 'pending'`.
10. **Non-Admin Moderation Update**: User A updates their own `/reviews/rev1` to `status: "approved"`.
11. **Admin Tampering with Client Text**: Admin attempts to update `comment` or `rating` alongside `status`.
12. **PII Leak / Self-Admin Escalation**: User B tries to read `/reviews/rev1/private/contact`, or User A tries to create `/admins/{userA}`.
