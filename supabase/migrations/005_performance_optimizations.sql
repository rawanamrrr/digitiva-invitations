-- Migration: Performance Optimizations for Section Processing
-- This migration adds database optimizations for faster section processing

-- Add composite index for invitation_sections upsert operations
CREATE INDEX IF NOT EXISTS idx_invitation_sections_composite 
  ON invitation_sections(invitation_id, section_key);

-- Add partial index for active invitations (paid status)
CREATE INDEX IF NOT EXISTS idx_invitations_paid_status 
  ON invitations(id) WHERE payment_status = 'paid';

-- Add index for discount code lookups
CREATE INDEX IF NOT EXISTS idx_discount_codes_code_active 
  ON discount_codes(code) WHERE active = true;

-- Create atomic function for discount code usage increment
CREATE OR REPLACE FUNCTION increment_discount_usage(discount_code TEXT)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  UPDATE discount_codes 
  SET current_uses = current_uses + 1
  WHERE code = discount_code 
    AND active = true;
END;
$$;

-- Add function to batch update invitation sections (for future use)
CREATE OR REPLACE FUNCTION upsert_invitation_sections(
  p_invitation_id UUID,
  p_sections JSONB
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  section_record RECORD;
BEGIN
  -- Loop through sections and upsert each one
  FOR section_record IN 
    SELECT 
      key as section_key,
      value as content
    FROM jsonb_each(p_sections)
  LOOP
    INSERT INTO invitation_sections (invitation_id, section_key, content)
    VALUES (p_invitation_id, section_record.section_key, section_record.content)
    ON CONFLICT (invitation_id, section_key)
    DO UPDATE SET 
      content = EXCLUDED.content,
      updated_at = NOW();
  END LOOP;
END;
$$;

-- Add function to get invitation with sections in single query
CREATE OR REPLACE FUNCTION get_invitation_with_sections(p_invitation_id UUID)
RETURNS TABLE(
  invitation_data JSONB,
  sections_data JSONB
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    to_jsonb(i.*) as invitation_data,
    COALESCE(
      jsonb_object_agg(s.section_key, s.content) FILTER (WHERE s.section_key IS NOT NULL),
      '{}'::jsonb
    ) as sections_data
  FROM invitations i
  LEFT JOIN invitation_sections s ON i.id = s.invitation_id
  WHERE i.id = p_invitation_id
  GROUP BY i.id;
END;
$$;