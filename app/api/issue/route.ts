import { NextRequest, NextResponse } from "next/server";

import createIssueSchema from "@/app/schemas/validations";
import prisma from "@/prisma/client";

export async function POST(request: NextRequest) {
    try {
        const body = await request?.json();
        const { title, description } = body;
        const validation = createIssueSchema.safeParse(body);
        if (!validation.success)
            return NextResponse.json(validation.error.format(), { status: 400 });

        let issue = await prisma.issue.create({
            data: {
                title, description
            }
        });
        return NextResponse.json(issue, { status: 201 });
    } catch (error) {
        console.log(error);
        return NextResponse.json({ status: 500, error: "Missing parameters", errorDetails: error});
    }
}