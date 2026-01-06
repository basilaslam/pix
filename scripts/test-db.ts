import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log("Attempting to connect to MongoDB...")
    console.log(`DATABASE_URL: ${process.env.DATABASE_URL}`) // Careful not to log secrets in prod, but ok for local debug if user sees it

    try {
        await prisma.$connect()
        console.log("✅ Successfully connected to MongoDB!")

        // Try a simple read
        const count = await prisma.user.count()
        console.log(`Database check passed. User count: ${count}`)

    } catch (e: any) {
        console.error("❌ Connection failed!")
        console.error("Error message:", e.message)
        console.error("\nMake sure your DATABASE_URL in .env starts with 'mongodb+srv://' and not 'prisma://'")
    } finally {
        await prisma.$disconnect()
    }
}

main()
