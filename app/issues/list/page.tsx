import { Table } from "@radix-ui/themes";
import Link from "@/app/components/Link";

import StatusBadge from "@/app/components/StatusBadge";
import CONFIG from "@/app/constants/constants";
import prisma from "@/prisma/client";

export const dynamic = "force-dynamic";

const ListIssues = async () => {
	const issues = await prisma.issue.findMany();
	return (
		<Table.Root variant="surface" className="mt-4 max-w-4xl">
			<Table.Header>
				<Table.Row>
					<Table.ColumnHeaderCell width="70%">Issue</Table.ColumnHeaderCell>
					<Table.ColumnHeaderCell width="10%" className="hidden md:table-cell">
						Status
					</Table.ColumnHeaderCell>
					<Table.ColumnHeaderCell width="20%" className="hidden md:table-cell">
						Created On
					</Table.ColumnHeaderCell>
				</Table.Row>
			</Table.Header>
			<Table.Body>
				{!!issues?.length ? (
					issues?.map((eachIssue) => {
						return (
							<Table.Row key={eachIssue.id}>
								<Table.Cell>
									<Link href={`${CONFIG.ROUTES.ISSUES}/${eachIssue.id}`}>
										{eachIssue.title}
									</Link>
									<div className="block md:hidden">
										<StatusBadge status={eachIssue.status} />
									</div>
								</Table.Cell>
								<Table.Cell className="hidden md:table-cell">
									<StatusBadge status={eachIssue.status} />
								</Table.Cell>
								<Table.Cell className="hidden md:table-cell">
									{eachIssue.createdAt.toDateString()}
								</Table.Cell>
							</Table.Row>
						);
					})
				) : (
					<div className="w-full p-2 text-center font-bold">
						No issue found! Lets start adding new.
					</div>
				)}
			</Table.Body>
		</Table.Root>
	);
};

export default ListIssues;
