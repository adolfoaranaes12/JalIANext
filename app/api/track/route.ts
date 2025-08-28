import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { supabase } from '@/lib/supabase';

const trackSchema = z.object({
  lead_email: z.string().email(),
  event: z.string(),
  meta: z.any().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = trackSchema.parse(body);

    let error = null;

    if (!supabase) {
      // Mock response for development
      console.log('Mock event tracked:', validatedData);
    } else {
      // Real Supabase insert
      const result = await supabase
        .from('funnel_events')
        .insert([validatedData]);
      
      error = result.error;
    }

    if (error) {
      console.error('Error tracking event:', error);
      return NextResponse.json(
        { error: 'Failed to track event' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.issues },
        { status: 400 }
      );
    }

    console.error('Track error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
