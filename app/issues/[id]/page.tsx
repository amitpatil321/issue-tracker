import StatusBadge from "@/app/components/StatusBadge";
import prisma from "@/prisma/client";
import { Card, Flex, Heading } from "@radix-ui/themes";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";

interface props {
	params: { id: string };
}

const viewIssue = async ({ params }: props) => {
	const issue = await prisma.issue.findUnique({
		where: { id: parseInt(params.id) },
	});

	if (!issue) notFound();

	return (
		<div className="max-w-4xl">
			<Heading as="h2" className="pb-3">
				{issue.title}
			</Heading>
			<hr />
			<Flex className="mt-3">
				<StatusBadge className="mr-4" status={issue.status} />
				{issue.createdAt.toDateString()}
			</Flex>
			<Card className="mt-5 prose lg:prose-xl">
				<Markdown>{issue.description}</Markdown>
			</Card>
		</div>
	);
};

export default viewIssue;
