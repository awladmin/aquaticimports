import { createClient } from "@supabase/supabase-js";

const c = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { autoRefreshToken: false, persistSession: false } },
);

const { data: usersData, error } = await c.auth.admin.listUsers({
  perPage: 200,
});
if (error) {
  console.error(error);
  process.exit(1);
}

const { data: profiles } = await c
  .from("profiles")
  .select("id, role, display_name");
const profileMap = new Map((profiles ?? []).map((p) => [p.id, p]));

const signedIn = (usersData?.users ?? [])
  .filter((u) => u.last_sign_in_at)
  .map((u) => ({
    email: u.email,
    name: profileMap.get(u.id)?.display_name ?? "(no name)",
    role: profileMap.get(u.id)?.role ?? "trade",
    lastSignIn: u.last_sign_in_at,
    createdAt: u.created_at,
  }))
  .sort(
    (a, b) => new Date(b.lastSignIn).getTime() - new Date(a.lastSignIn).getTime(),
  );

console.log("Total users in system: " + (usersData?.users?.length ?? 0));
console.log("Users who have ever signed in: " + signedIn.length);
console.log();
console.log("Sorted by most recent sign-in:");
console.log("---");
for (const u of signedIn) {
  const when = new Date(u.lastSignIn)
    .toISOString()
    .replace("T", " ")
    .slice(0, 16);
  console.log(
    when +
      " UTC  [" +
      u.role.padEnd(5) +
      "]  " +
      u.email +
      "  (" +
      u.name +
      ")",
  );
}
