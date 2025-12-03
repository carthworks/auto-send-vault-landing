import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { name, email, message } = body;

        // Validate input
        if (!email || !name) {
            return NextResponse.json(
                { error: 'Name and email are required' },
                { status: 400 }
            );
        }

        // TODO: Add your email service integration here
        // For now, just log the submission
        console.log('Contact form submission:', { name, email, message });

        // Simulate processing delay
        await new Promise(resolve => setTimeout(resolve, 500));

        return NextResponse.json(
            {
                success: true,
                message: 'Thanks for your interest! We\'ll send your invite link soon.'
            },
            { status: 200 }
        );
    } catch (error) {
        console.error('Contact form error:', error);
        return NextResponse.json(
            { error: 'Failed to process submission' },
            { status: 500 }
        );
    }
}
