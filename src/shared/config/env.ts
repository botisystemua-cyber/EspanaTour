interface AppEnv {
  supabaseUrl: string;
  supabaseAnonKey: string;
}

function read(name: string): string {
  const value = import.meta.env[name];
  if (!value || typeof value !== 'string') {
    console.warn(`[env] ${name} is not set. Using empty string placeholder.`);
    return '';
  }
  return value;
}

export const env: AppEnv = {
  supabaseUrl: read('VITE_SUPABASE_URL'),
  supabaseAnonKey: read('VITE_SUPABASE_ANON_KEY'),
};
