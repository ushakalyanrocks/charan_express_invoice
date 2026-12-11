# Charan Express Invoice

1. GitHub > Settings > Secrets and variables > Actions, add:
   - Required: `AUTH_SUPABASE_URL`, `AUTH_SUPABASE_ANON_KEY`, `DATA_SUPABASE_URL`, `DATA_SUPABASE_ANON_KEY`
   - Optional: `ADMIN_EMAIL` (email allowed to see Add Invoice)
2. Settings > Pages > Source: GitHub Actions.
3. Create each user in BOTH Supabase projects with the same email and password.
4. Turn off public sign-ups in both projects.
5. Push to `main`.
