export interface IUser {
    id: string; // Typically maps to Supabase auth.users id (UUID)
    email: string;
    name: string;
    photo_url: string | null;
    dob: string | null; // Date of birth, ideally stored as 'YYYY-MM-DD' or ISO string
    created_at: string;
    updated_at?: string;

    // Extra basic details
    phone_number?: string | null;
    bio?: string | null;
    location?: string | null;
}
