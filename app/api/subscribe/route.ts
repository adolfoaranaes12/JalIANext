import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { supabase } from '@/lib/supabase';
import { sendKitEmail } from '@/lib/email';

const subscribeSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Valid email is required'),
  role: z.string().optional(),
  company: z.string().optional(),
  phone: z.string().optional(),
  niche: z.string().default('hotels'),
  utm_source: z.string().optional(),
  utm_campaign: z.string().optional(),
  consent: z.boolean().default(true),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = subscribeSchema.parse(body);

    let lead;
    let insertError = null;

    if (!supabase) {
      // Mock response for development
      lead = { id: 'mock-id' };
      console.log('Mock lead created:', validatedData);
    } else {
      // Real Supabase insert
      const result = await supabase
        .from('leads')
        .insert([validatedData])
        .select()
        .single();
      
      lead = result.data;
      insertError = result.error;
    }

    if (insertError) {
      console.error('Error inserting lead:', insertError);
      return NextResponse.json(
        { error: 'Failed to save lead' },
        { status: 500 }
      );
    }

    // Send kit email
    try {
      await sendKitEmail(validatedData.email, validatedData.name);
    } catch (emailError) {
      console.error('Error sending email:', emailError);
      // Don't fail the request if email fails
    }

    return NextResponse.json({
      success: true,
      message: 'Kit sent successfully',
      lead: {
        id: lead.id,
        email: lead.email,
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.issues },
        { status: 400 }
      );
    }

    console.error('Subscribe error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
