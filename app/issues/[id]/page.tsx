import StatusBadge from "@/app/components/StatusBadge";
import prisma from "@/prisma/client";
import { Button, Card, Flex, Heading } from "@radix-ui/themes";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import { Pencil2Icon } from "@radix-ui/react-icons";
import Link from "@/app/components/Link";

import CONFIG from "@/app/constants/constants";

interface Props {
	params: { id: string };
}

interface ButtonProps {
	issueId: number;
}

const viewIssue = async ({ params }: Props) => {
	const issue = await prisma.issue.findUnique({
		where: { id: parseInt(params.id) },
	});

	if (!issue) notFound();

	return (
		<div className="max-w-4xl">
			<Flex justify="between" align="center">
				<Heading as="h2" className="pb-3 inline-block" style={{ flex: "1" }}>
					{issue.title}
				</Heading>
				<div className="hidden md:block" style={{ flex: "0 0 auto" }}>
					<EditButton issueId={issue.id} />
				</div>
			</Flex>
			<hr />
			<Flex className="mt-3">
				<StatusBadge className="mr-4" status={issue.status} />
				{issue.createdAt.toDateString()}
			</Flex>
			<Card className="mt-5 prose max-w-4xl">
				<Markdown>{issue.description}</Markdown>
			</Card>
			<div className="block mt-4 md:hidden">
				<EditButton issueId={issue.id} />
			</div>
		</div>
	);
};

const EditButton = ({ issueId }: ButtonProps) => (
	<Link href={`${CONFIG.ROUTES.ISSUES}/${issueId}/edit`}>
		<Button>
			<Pencil2Icon />
			Edit Issue
		</Button>
	</Link>
);

export default viewIssue;
