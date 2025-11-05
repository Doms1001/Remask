import { createClient } from "@supabase/supabase-js";

// 👇 Replace these two values with your actual Supabase project details
const SUPABASE_URL = "https://leetbfddinzacqjbawjt.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxlZXRiZmRkaW56YWNxamJhd2p0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI3MTYzNDksImV4cCI6MjA3ODI5MjM0OX0.HiS_OzpSP7x9mb1w68CcnVmDHzbmnpswSG6ABZDYorw";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
