-- ============================================
-- AUTH TRIGGER FOR USER CREATION
-- ============================================
-- This trigger automatically creates a user profile in public.users
-- when a user confirms their email in Supabase Auth.
--
-- Run this in Supabase SQL Editor

-- Function to handle new user creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    -- Only create profile if email is confirmed
    -- The user metadata contains company info from signup
    IF NEW.email_confirmed_at IS NOT NULL THEN
        INSERT INTO public.users (id, email, company_id, role)
        VALUES (
            NEW.id,
            NEW.email,
            (NEW.raw_user_meta_data->>'company_id')::uuid,
            COALESCE(NEW.raw_user_meta_data->>'role', 'admin')
        )
        ON CONFLICT (id) DO NOTHING;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Drop existing trigger if exists
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP TRIGGER IF EXISTS on_auth_user_updated ON auth.users;

-- Create trigger for new users (runs on INSERT and UPDATE)
-- UPDATE is needed because email_confirmed_at is set on confirmation
CREATE TRIGGER on_auth_user_updated
    AFTER UPDATE ON auth.users
    FOR EACH ROW
    WHEN (OLD.email_confirmed_at IS NULL AND NEW.email_confirmed_at IS NOT NULL)
    EXECUTE FUNCTION public.handle_new_user();

-- Also handle case where email confirmation is disabled (immediate insert)
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    WHEN (NEW.email_confirmed_at IS NOT NULL)
    EXECUTE FUNCTION public.handle_new_user();
