// Opens the lab only for people who are logged in; everyone else goes to the sign-up page.
(() => {
  const root = document.documentElement;
  root.style.visibility = "hidden";
  const leave = () => location.replace("login");
  const { url, key } = window.LAB_CONFIG || {};
  if (!url || !key || !window.supabase) return leave();
  const db = supabase.createClient(url, key);
  db.auth.onAuthStateChange(event => { if (event === "SIGNED_OUT") leave(); });
  const ready = new Promise(r => document.readyState === "loading" ? addEventListener("DOMContentLoaded", r) : r());
  Promise.all([db.auth.getSession(), ready]).then(([{ data }]) => {
    if (!data.session) return leave();
    const u = data.session.user, b = document.getElementById("logout");
    b.title = "Logged in as " + (u.user_metadata?.full_name || u.email);
    b.onclick = async () => { b.disabled = true; await db.auth.signOut({ scope: "local" }); leave(); };
    root.style.visibility = "";
  }).catch(leave);
})();
