import { supabase } from './supabase';

function throwIfMissingTable(error: any, tableName: string) {
  if (error?.code === 'PGRST205') {
    throw new Error(`Supabase table '${tableName}' does not exist. Run the SQL in supabase/migrations/001_initial_schema.sql against the project configured by NEXT_PUBLIC_SUPABASE_URL.`);
  }
}

async function createUserRecord(userId: string, role: 'senior' | 'companion') {
  const email = `${role}.${userId}@kampungplus.local`;
  const { error } = await supabase.from('users').insert([
    {
      id: userId,
      email,
      role,
    },
  ]);

  if (error) {
    throwIfMissingTable(error, 'users');
    throw error;
  }
}

// Senior profile operations
export async function createSeniorProfile(userId: string, data: {
  name: string;
  interests: string[];
  availability: string[];
  mobilityNotes: string[];
  emergencyContact: string;
}) {
  await createUserRecord(userId, 'senior');

  const { data: profile, error } = await supabase
    .from('senior_profiles')
    .insert([
      {
        user_id: userId,
        name: data.name,
        interests: data.interests.join('; '),
        availability: data.availability.join('; '),
        mobility_notes: data.mobilityNotes.join('; '),
        emergency_contact: data.emergencyContact,
      },
    ])
    .select();

  if (error) {
    throwIfMissingTable(error, 'senior_profiles');
    throw error;
  }
  return profile?.[0];
}

export async function getSeniorProfile(userId: string) {
  const { data, error } = await supabase
    .from('senior_profiles')
    .select('*')
    .eq('user_id', userId)
    .single();

  if (error) {
    throwIfMissingTable(error, 'senior_profiles');
    if (error.code !== 'PGRST116') throw error;
  }
  return data;
}

// Companion profile operations
export async function createCompanionProfile(userId: string, data: {
  name: string;
  skills: string[];
  availability: string[];
}) {
  await createUserRecord(userId, 'companion');

  const { data: profile, error } = await supabase
    .from('companion_profiles')
    .insert([
      {
        user_id: userId,
        name: data.name,
        skills: data.skills.join('; '),
        availability: data.availability.join('; '),
      },
    ])
    .select();

  if (error) {
    throwIfMissingTable(error, 'companion_profiles');
    throw error;
  }
  return profile?.[0];
}

export async function getCompanionProfile(userId: string) {
  const { data, error } = await supabase
    .from('companion_profiles')
    .select('*')
    .eq('user_id', userId)
    .single();

  if (error) {
    throwIfMissingTable(error, 'companion_profiles');
    if (error.code !== 'PGRST116') throw error;
  }
  return data;
}

export async function getAllCompanions() {
  const { data, error } = await supabase
    .from('companion_profiles')
    .select('*');

  if (error) throw error;
  return data || [];
}

// Session operations
export async function createSession(seniorId: string, data: {
  sessionDate: string;
  sessionTime: string;
  companionId?: string;
}) {
  const { data: session, error } = await supabase
    .from('sessions')
    .insert([
      {
        senior_id: seniorId,
        companion_id: data.companionId || null,
        session_date: data.sessionDate,
        session_time: data.sessionTime,
        status: 'pending',
      },
    ])
    .select();

  if (error) {
    throwIfMissingTable(error, 'sessions');
    throw error;
  }
  return session?.[0];
}

export async function getSessions(seniorId?: string, companionId?: string) {
  let query = supabase.from('sessions').select('*');

  if (seniorId) query = query.eq('senior_id', seniorId);
  if (companionId) query = query.eq('companion_id', companionId);

  const { data, error } = await query;
  if (error) {
    throwIfMissingTable(error, 'sessions');
    throw error;
  }
  return data || [];
}

export async function updateSessionStatus(sessionId: string, status: string) {
  const { data, error } = await supabase
    .from('sessions')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', sessionId)
    .select();

  if (error) throw error;
  return data?.[0];
}

// Feedback operations
export async function createFeedback(sessionId: string, data: {
  rating: number;
  visitNotes: string;
}) {
  const { data: feedback, error } = await supabase
    .from('feedback')
    .insert([
      {
        session_id: sessionId,
        rating: data.rating,
        visit_notes: data.visitNotes,
      },
    ])
    .select();

  if (error) {
    throwIfMissingTable(error, 'feedback');
    throw error;
  }
  return feedback?.[0];
}
