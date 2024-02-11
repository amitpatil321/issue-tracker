import prisma from "@/prisma/client";
import { notFound } from "next/navigation";
import IssueForm from "@/app/issues/_component/IssueForm";

interface Props {
	params: { id: string };
}

const EditIssue = async ({ params }: Props) => {
	const issue = await prisma.issue.findUnique({
		where: { id: parseInt(params.id) },
	});

	if (!issue) notFound();

	return <IssueForm issue={issue} />;
};

export default EditIssue;
