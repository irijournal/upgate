---
title: 'Roles and permissions: who may see what in your software'
seoTitle: 'Roles and Permissions (RBAC) Explained with an Example'
description: 'The accountant needs fees, the teacher needs attendance, nobody needs everything. How to plan roles on one page, and why hiding a button isn''t security.'
date: 2026-12-23
topic: 'software'
tags: ['permissions', 'security', 'saas']
service: 'web-apps-saas'
faqs:
  - q: 'What is RBAC?'
    a: 'Role-based access control. People get a role such as teacher or accountant, and the role has permissions. You change a role once instead of fifty people one by one.'
  - q: 'How many roles should we start with?'
    a: 'Three or four. If each person ends up with a private role, the roles describe people and not jobs, and nobody will be able to maintain them.'
---

In the first month everybody is an admin, because it's easier. In the tenth month somebody leaves for a competitor with the whole customer list. Both things happened because of the same decision.

## Plan it on paper

Write jobs across the top and actions down the side. A coaching institute might look like this:

| | Owner | Accounts | Teacher | Reception |
|---|---|---|---|---|
| See student names | ✓ | ✓ | own batches | ✓ |
| Mark attendance | ✓ | | own batches | |
| See fees | ✓ | ✓ | | due or paid only |
| Change fees | ✓ | ✓ | | |
| Export a list | ✓ | | | |
| Delete anything | ✓ | | | |

Two rows deserve a longer talk. **Export** is how lists leave the building. **Delete** should mostly be "archive", so that it can be undone.

And look at "own batches". The question isn't only *what* may they do, but *to which rows*. Most systems get the first right and forget the second.

## Hiding a button isn't security

If the "Edit fee" button is only invisible, anyone can send the same request by hand. The check belongs on the server, before each action:

```js
const can = {
  owner: ['*'],
  accounts: ['student:read', 'fee:read', 'fee:write'],
  teacher: ['student:read', 'attendance:write'],
};

const allowed = (user, action) => (can[user.role] ?? []).some((p) => p === '*' || p === action);

export function changeFee(user, student, amount) {
  if (!allowed(user, 'fee:write')) throw new Error('Not allowed');
  if (user.branch !== student.branch) throw new Error('Not your branch');
  return { ...student, fee: amount, changedBy: user.id, changedAt: new Date().toISOString() };
}
```

Unknown role? The list is empty, so the answer is no. Start from "no" and add, never from "yes" and subtract.

## Write down who did what

For money, marks, prices and personal data keep a log: who, what, old value, new value, when. Nobody reads it for months. On the day of an argument it ends the argument in a minute.

## Habits that keep it clean

1. **One login per person.** A shared "reception" password can't tell you anything.
2. **Remove access on the last day**, not at the end of the month.
3. **Look at the list twice a year.** Who are these people, and why are four of them admins?
4. **Test as the lowest role.** Log in as a teacher and try to open the fee page by typing its address.

Our [school portal demo](/projects/school-fees-attendance-portal/) has a button called "A parent opens another child’s fees". Press it and read what the server answers. If several companies use the same software, there's one more wall to build: [keeping their data apart](/journal/multi-tenant-database/).
