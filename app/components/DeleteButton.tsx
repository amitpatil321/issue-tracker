"use client";
import { TrashIcon } from "@radix-ui/react-icons";
import { AlertDialog, Button, Flex } from "@radix-ui/themes";
import { useState } from "react";
import * as Toast from "@radix-ui/react-toast";

import Loading from "@/app/components/Loading";
import CONFIG from "@/app/constants/constants";
import { deleteIssue } from "@/app/services/issues.api";
import { useRouter } from "next/navigation";

interface ButtonProps {
	issueId: number;
}

const DeleteButton = ({ issueId }: ButtonProps) => {
	const router = useRouter();
	const [loading, setLoading] = useState(false);
	const [response, setResponse] = useState({});

	const onDeleteIssue = async (issueId: number): Promise<void> => {
		setLoading(true);
		try {
			let deleteResponse = await deleteIssue(issueId);
			if (deleteResponse?.status === 200) {
				setLoading(false);
				router.push(CONFIG.ROUTES.ISSUES);
				router.refresh();
			} else console.error("Error deleting issue");
		} catch (error) {
			console.error("Error deleting issue");
		}
	};

	return (
		<AlertDialog.Root>
			<AlertDialog.Trigger>
				<Button color="red">
					<TrashIcon />
					Delete Issue
				</Button>
			</AlertDialog.Trigger>
			<AlertDialog.Content style={{ maxWidth: 450 }}>
				<AlertDialog.Title>Delete Issue</AlertDialog.Title>
				<AlertDialog.Description size="2">
					Are you sure? This issue will no deleted permanently.
				</AlertDialog.Description>

				<Flex gap="3" mt="4" justify="end">
					<AlertDialog.Cancel>
						<Button variant="soft" color="gray">
							Cancel
						</Button>
					</AlertDialog.Cancel>
					<AlertDialog.Action>
						<Button
							variant="solid"
							color="red"
							onClick={() => onDeleteIssue(issueId)}
						>
							<Loading loading={loading} />
							Delete
						</Button>
					</AlertDialog.Action>
				</Flex>
			</AlertDialog.Content>
		</AlertDialog.Root>
	);
};

export default DeleteButton;
