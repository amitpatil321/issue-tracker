import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/prisma/client"

const createIssueSchema = z.object({
    title: z.string().min(3, "Title too small").max(255, "Title should be less than 255 characters long"),
    description: z.string().min(3, "Description is too small").max(255, "Description should be less than 255 characters long")
})

export async function POST(request: NextRequest) {
    try {
        const body = await request?.json();
        const { title, description } = body;
        const validation = createIssueSchema.safeParse(body);
        if (!validation.success)
            return NextResponse.json(validation.error.errors, { status: 400 });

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