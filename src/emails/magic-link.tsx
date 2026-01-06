import {
    Body,
    Container,
    Head,
    Heading,
    Html,
    Img,
    Link,
    Preview,
    Section,
    Text,
    Button,
} from "@react-email/components";
import * as React from "react";

interface MagicLinkEmailProps {
    loginUrl: string;
    host: string;
}

export const MagicLinkEmail = ({
    loginUrl,
    host,
}: MagicLinkEmailProps) => (
    <Html>
        <Head />
        <Preview>Log in to {host}</Preview>
        <Body style={main}>
            <Container style={container}>
                {/* Placeholder for Logo - easiest is to use text or an external URL if available */}
                <Heading style={h1}>Pix</Heading>

                <Text style={text}>
                    You requested a login link for <strong>{host}</strong>.
                </Text>

                <Section style={buttonContainer}>
                    <Button style={button} href={loginUrl}>
                        Log in to Pix
                    </Button>
                </Section>

                <Text style={text}>
                    If you didn't request this, you can safely ignore this email.
                </Text>

                <Text style={footer}>
                    © {new Date().getFullYear()} Pix Inc.
                </Text>
            </Container>
        </Body>
    </Html>
);

export default MagicLinkEmail;

const main = {
    backgroundColor: "#000000",
    fontFamily:
        "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Ubuntu,sans-serif",
};

const container = {
    backgroundColor: "#111111",
    margin: "0 auto",
    padding: "40px 20px",
    borderRadius: "12px",
    maxWidth: "480px",
    border: "1px solid #333",
    marginTop: "40px",
};

const h1 = {
    color: "#fff",
    fontSize: "24px",
    fontWeight: "bold" as const,
    marginBottom: "24px",
    textAlign: "center" as const,
    letterSpacing: "-0.5px",
};

const text = {
    color: "#b0b0b0",
    fontSize: "16px",
    lineHeight: "26px",
    textAlign: "center" as const,
};

const buttonContainer = {
    textAlign: "center" as const,
    marginTop: "32px",
    marginBottom: "32px",
};

const button = {
    backgroundColor: "#6366f1", // Indigo-500
    borderRadius: "8px",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "bold",
    textDecoration: "none",
    textAlign: "center" as const,
    display: "inline-block",
    padding: "12px 32px",
};

const footer = {
    color: "#666",
    fontSize: "14px",
    marginTop: "40px",
    textAlign: "center" as const,
};
