# Password Field

The Password Field helps users choose a password that meets your policy, by rating its strength and ticking each rule
as they type.
A Meter shows the strength, also said in words under it, and a list shows which rules the password meets.
The strength grows with the length of the password, and stays below Fair until the password meets every rule.
Use it wherever a password is created or changed.

It needs `@ovhcloud/ods-react` 20.1 or later, the first version with the VisuallyHidden component.

## Do's & don'ts

### Do

- Replace the rules and the rating with your own password policy, and keep the list in the same order as the policy.
- Say the strength in words: its color alone does not tell every user how strong the password is.
- Keep the new-password autocomplete hint on the field, so that password managers offer to generate and save the password.

### Don't

- Don't use it on a sign-in form: the strength and the rules only make sense for a new password.
- Don't rate the strength by the number of rules met: a password as easy to guess as Password123! meets them all.
- Don't rely on the strength shown in the browser alone: check the password again on the server, against a list of
  common and breached passwords.
