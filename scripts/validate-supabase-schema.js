const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY in environment.');
  process.exit(1);
}

const requiredTables = [
  'users',
  'senior_profiles',
  'companion_profiles',
  'sessions',
  'matches',
  'feedback',
];

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function validate() {
  const results = [];

  for (const table of requiredTables) {
    const { error, status } = await supabase.from(table).select('id').limit(1);
    if (error) {
      results.push({ table, ok: false, message: error.message || 'Unknown error', code: error.code || 'UNKNOWN' });
    } else if (status === 200) {
      results.push({ table, ok: true });
    } else {
      results.push({ table, ok: false, message: `Unexpected status ${status}` });
    }
  }

  const missing = results.filter((item) => !item.ok);
  if (missing.length === 0) {
    console.log('✅ Supabase schema validation passed. All required tables exist.');
    process.exit(0);
  }

  console.error('❌ Supabase schema validation failed.');
  missing.forEach((item) => {
    console.error(`- ${item.table}: ${item.message} (code: ${item.code || 'N/A'})`);
  });
  console.error('\nRun the SQL in supabase/migrations/001_initial_schema.sql against the Supabase project configured by NEXT_PUBLIC_SUPABASE_URL');
  process.exit(1);
}

validate().catch((error) => {
  console.error('Validation error:', error.message || error);
  process.exit(1);
});
