import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email, subject, message } = body;

        // Validate input
        if (!name || !email || !message) {
            return NextResponse.json(
                { message: 'Name, email, and message are required.' },
                { status: 400 }
            );
        }

        // Simulate email sending (Log to console)
        console.log('--- NEW CONTACT FORM SUBMISSION ---');
        console.log(`From: ${name} <${email}>`);
        console.log(`Subject: ${subject || '(No Subject)'}`);
        console.log(`Message: ${message}`);
        console.log('--- END OF SUBMISSION ---');

        // In a real application, you would use nodemailer here:
        // const transporter = nodemailer.createTransport({ ... });
        // await transporter.sendMail({ ... });

        return NextResponse.json(
            { message: 'Message sent successfully' },
            { status: 200 }
        );
    } catch (error) {
        console.error('Error processing contact form:', error);
        return NextResponse.json(
            { message: 'Failed to process request' },
            { status: 500 }
        );
    }
}
