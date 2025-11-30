-- ============================================
-- FIX RLS POLICIES FOR SIGNUP
-- ============================================
-- Run this in Supabase SQL Editor to allow signups

-- Allow anyone to insert companies (for signup flow)
CREATE POLICY "Anyone can create companies"
    ON companies FOR INSERT
    WITH CHECK (true);

-- Allow anyone to insert users (for signup flow)
CREATE POLICY "Anyone can create users"
    ON users FOR INSERT
    WITH CHECK (true);
