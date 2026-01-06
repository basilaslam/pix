import { Resend } from 'resend';
import { MagicLinkEmail } from '@/emails/magic-link';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendMagicLink(email: string, url: string) {
    // In development with no API key, log to console
    if (process.env.NODE_ENV === 'development' && !process.env.RESEND_API_KEY) {
        console.log("\n\n----------------------------------------------")
        console.log("💌 [DEV] Mock Sending Magic Link via Resend:")
        console.log(`To: ${email}`)
        console.log(`Link: ${url}`)
        console.log("----------------------------------------------\n\n")
        return;
    }

    try {
        const { data, error } = await resend.emails.send({
            from: process.env.EMAIL_FROM || 'onboarding@resend.dev',
            to: email,
            subject: 'Log in to Pix',
            react: MagicLinkEmail({ loginUrl: url, host: new URL(url).host }),
        });

        if (error) {
            console.error("❌ Resend Error:", error);
            throw new Error("Failed to send verification email");
        }

        console.log("✅ Email sent successfully:", data?.id);
    } catch (error) {
        console.error("Failed to send email:", error);
        throw error;
    }
}
