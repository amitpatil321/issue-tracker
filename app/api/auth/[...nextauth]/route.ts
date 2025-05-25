/*
import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import prisma from "@/prisma/client";

export const handler = NextAuth({
	// Configure one or more authentication providers
	adapter: PrismaAdapter(prisma),
	providers: [
		GoogleProvider({
			clientId: process.env.GOOGLE_CLIENT_ID!,
			clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
		}),
	],
	session: {
		strategy: "jwt"
	}
});
export { handler as GET, handler as POST }
*/

// import prisma from "@/prisma/client";
// import { PrismaAdapter } from "@next-auth/prisma-adapter";
// import GoogleProvider from "next-auth/providers/google";

// const authOptions: NextAuthOptions = {
// 	adapter: PrismaAdapter(prisma),
// 	providers: [
// 		GoogleProvider({
// 			clientId: process.env.GOOGLE_CLIENT_ID!,
// 			clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
// 		}),
// 	],
// 	session: {
// 		strategy: "jwt",
// 	},
// };

// export async function GET(request: NextRequest) {
// 	const session = await getServerSession(authOptions);
// 	return NextResponse.json({ session });
// }

// export async function POST(request: NextRequest) {
// 	const session = await getServerSession(authOptions);
// 	return NextResponse.json({ session });
// }

import authOptions from "@/app/auth/authOptions";
import NextAuth from "next-auth";

export const handler = NextAuth(authOptions);
// export default NextAuth(authOptions);
export { handler as GET, handler as POST };

// export async function GET(request: NextRequest) {
// 	const session = await getServerSession(authOptions);
// 	// if (!session) {
// 	// 	return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
// 	// }
// 	return NextResponse.json({ session });
// }

// export async function POST(request: NextRequest) {
// 	const session = await getServerSession(authOptions);
// 	return NextResponse.json({ session });
// }
