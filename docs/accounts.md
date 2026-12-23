# Account rules

Status: draft. Both of us must agree before we build this.

## Who can create whom

| Signed-in role | Can create | Where |
|---|---|---|
| Superadmin | Principal | Any school |
| Principal | Admin, teacher | Their own school only |
| Everyone else | Nobody | - |

- There is no public sign-up.
- For a principal, the server takes the school from the signed-in account. It never trusts a school ID sent by the browser.
- Nobody can give a role that is not in their row above.

## First password

- The server makes a random temporary password and shows it once to the person creating the account.
- The database stores only its hash.
- The user must choose a new password at first login, before they can open anything else.
- The new password must have at least 10 characters.

## When someone leaves

- Set `is_active` to false. Never delete the user.
- A disabled user is blocked on their next request, even if they are already signed in.
- Old attendance and fee records keep showing who entered them.
- A superadmin can disable principals. A principal can disable admins and teachers of their own school only.
- If the person also has a role at another school, a principal cannot disable the whole account. See the open questions.

## Still to decide

1. Who creates organization, student and parent accounts?
2. How do parents and students without an email sign in?
3. Who resets a forgotten password?
4. How do we remove someone from one school when they also have a role at another?
