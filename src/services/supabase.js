import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://omhsvragxtqlcvaestss.supabase.co";
// const supabaseKey = import.meta.env.SUPABASE_KEY;
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9taHN2cmFneHRxbGN2YWVzdHNzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY0MTkwNTQsImV4cCI6MjA3MTk5NTA1NH0.xTseut5InArKOsJtJPDGR7ydTG1_VhRV1tPlLIvhO5E";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
