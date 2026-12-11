# Charan Express Invoice

1. GitHub > Settings > Secrets and variables > Actions, add:
   - Required: `AUTH_SUPABASE_URL`, `AUTH_SUPABASE_ANON_KEY`, `DATA_SUPABASE_URL`, `DATA_SUPABASE_ANON_KEY`
2. Settings > Pages > Source: GitHub Actions.
3. Create each user in BOTH Supabase projects with the same email and password. Users need an account in both projects to sign in and access invoice data.
4. Run the SQL in [RLS.txt](./RLS.txt) in the **Data Supabase project** (the project configured by `DATA_SUPABASE_URL`). This grants signed-in users access to view and manage invoices.
5. Turn off public sign-ups in both projects.
6. Push to `main`. Any signed-in user can add and view invoices.
