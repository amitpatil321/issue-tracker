import { NextRequest, NextResponse } from "next/server";

import authOptions from "@/app/auth/authOptions";
import issueScheme from "@/app/schemas/validations";
import prisma from "@/prisma/client";
import { getServerSession } from "next-auth";

export async function PATCH(
	request: NextRequest,
	{ params }: { params: { id: string } }
) {
	const session = getServerSession(authOptions);
	if (!session) {
		return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
	}

	const body = await request.json();
	const validation = issueScheme.safeParse(body);
	const issueId = parseInt(params.id);

	if (!validation.success) {
		return NextResponse.json({ error: validation.error.format(), status: 400 });
	} else {
		let findIssue = await prisma.issue.findUnique({
			where: { id: issueId },
		});
		if (!findIssue)
			return NextResponse.json({ status: 404, error: "Issue not found" });

		const { title, description } = body;
		let issue = await prisma.issue.update({
			where: { id: issueId },
			data: {
				title,
				description,
			},
		});
		return NextResponse.json({ status: 200, data: { ...issue } });
	}
}

export async function DELETE(
	request: NextRequest,
	{ params }: { params: { id: string } }
) {
	const session = await getServerSession(authOptions);
	if (!session) {
		return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
	}

	const issueId = parseInt(params.id);

	let findIssue = await prisma.issue.findUnique({
		where: { id: issueId },
	});
	if (!findIssue)
		return NextResponse.json({ status: 404, error: "Issue not found" });

	let issue = await prisma.issue.delete({
		where: { id: issueId },
	});
	return NextResponse.json({ status: 200, data: {} });
}
