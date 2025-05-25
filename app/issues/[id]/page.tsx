import prisma from "@/prisma/client";
import { Pencil2Icon } from "@radix-ui/react-icons";
import { Button, Card, Flex, Heading } from "@radix-ui/themes";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";

import CONFIG from "@/app/constants/constants";

import authOptions from "@/app/auth/authOptions";
import DeleteButton from "@/app/components/DeleteButton";
import Link from "@/app/components/Link";
import StatusBadge from "@/app/components/StatusBadge";
import { getServerSession } from "next-auth";

interface Props {
	params: { id: string };
}

interface ButtonProps {
	issueId: number;
}

const viewIssue = async ({ params }: Props) => {
	const session = await getServerSession(authOptions);
	const issue = await prisma.issue.findUnique({
		where: { id: parseInt(params.id) },
	});

	if (!issue) notFound();

	const DeleteIssueButton = () => <DeleteButton issueId={issue.id} />;
	const EditIssueButton = ({ issueId }: ButtonProps) => (
		<Link href={`${CONFIG.ROUTES.ISSUES}/${issueId}/edit`}>
			<Button>
				<Pencil2Icon />
				Edit Issue
			</Button>
		</Link>
	);

	const ActionButtons = () =>
		session && (
			<Flex align="center" gap="3">
				<EditIssueButton issueId={issue.id} />
				<DeleteIssueButton />
			</Flex>
		);

	return (
		<div className="max-w-4xl">
			<Flex justify="between" align="center">
				<Heading as="h2" className="inline-block pb-3" style={{ flex: "1" }}>
					{issue.title}
				</Heading>
				<div className="hidden md:block" style={{ flex: "0 0 auto" }}>
					<ActionButtons />
				</div>
			</Flex>
			<hr />
			<Flex className="mt-3">
				<StatusBadge className="mr-4" status={issue.status} />
				{issue.createdAt.toDateString()}
			</Flex>
			<Card className="mt-5 max-w-4xl prose">
				<Markdown>{issue.description}</Markdown>
			</Card>
			<div className="md:hidden block mt-4">
				<ActionButtons />
			</div>
		</div>
	);
};

export default viewIssue;
