// Values in %%..%% are filled from GitHub Secrets on deploy
const ADMIN_EMAIL = "%%ADMIN_EMAIL%%"; // only this user sees Add Invoice
const FEATURES = { payroll: false, quotation: false };
const authDb = supabase.createClient("%%AUTH_SUPABASE_URL%%", "%%AUTH_SUPABASE_ANON_KEY%%");
const dataDb = supabase.createClient("%%DATA_SUPABASE_URL%%", "%%DATA_SUPABASE_ANON_KEY%%");
async function signOutBoth() { await Promise.allSettled([authDb.auth.signOut(), dataDb.auth.signOut()]); }
async function currentUser() {
  const [a, d] = await Promise.all([authDb.auth.getUser(), dataDb.auth.getUser()]);
  if (a.data.user && d.data.user) return a.data.user;
  if (a.data.user || d.data.user) await signOutBoth();
  return null;
}
