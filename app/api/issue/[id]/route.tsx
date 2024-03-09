import { NextRequest, NextResponse } from "next/server";

import prisma from "@/prisma/client";
import issueScheme from "@/app/schemas/validations";

export async function PATCH(
	request: NextRequest,
	{ params }: { params: { id: string } }
) {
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
