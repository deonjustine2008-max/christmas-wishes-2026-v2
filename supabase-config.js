
/* CHRISTMAS WISHES 2026 V2
   Shared Supabase Configuration */

window.SUPABASE_URL =
    "https://yacuxekvhesdzgxkdhtb.supabase.co";

window.SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_Akqlg0ns8Pf_8i27cq67qA_ZgnLTcQx";

if (!window.supabase || !window.supabase.createClient) {
    console.error("Supabase library has not been loaded.");
} else {
    window.supabaseClient = window.supabase.createClient(
        window.SUPABASE_URL,
        window.SUPABASE_PUBLISHABLE_KEY
    );

    console.log("Supabase configuration initialized.");
}
