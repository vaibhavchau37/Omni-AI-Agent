# OmniAgent Sign-In Experience

## Goal
Create a polished, responsive sign-in experience that fits OmniAgent’s warm Indian palette and feels clear on phones, tablets, and desktop.

## Build
- Add a dedicated sign-in page with email/password sign-in and account creation, plus Google and Sign in with Lovable options.
- Include password recovery and the required reset-password page, and clearly handle confirmation, loading, and error states.
- Connect the page to the existing account service and restore the correct destination after sign-in.
- Apply the access choice from the user’s answers: either require sign-in for everyone or retain guest chat and protect the admin area.
- Keep accounts email-only; do not collect or store extra profile details. Never use hardcoded admin credentials or client-side role checks.

## Technical details
- Add `/login` and `/reset-password` routes using the current React Router and semantic UI tokens.
- Use the existing auth client, provider configuration, and server-validated sessions. If the selected access mode requires admin authorization, enforce it with server-validated roles and protected database policies and grants.
- Keep the existing chat layout and responsive history sidebar unchanged outside the chosen access flow.
