import React from "react";
import { Table } from "@radix-ui/themes";

import prisma from "@/prisma/client";
import CONFIG from "@/app/constants/constants";
import StatusBadge from "@/app/components/StatusBadge";

const ListIssues = async () => {
	const issues = await prisma.issue.findMany();

	return (
		<Table.Root variant="surface" className="mt-4">
			<Table.Header>
				<Table.Row>
					<Table.ColumnHeaderCell>Issue</Table.ColumnHeaderCell>
					<Table.ColumnHeaderCell className="hidden md:table-cell">
						Status
					</Table.ColumnHeaderCell>
					<Table.ColumnHeaderCell className="hidden md:table-cell">
						Created On
					</Table.ColumnHeaderCell>
				</Table.Row>
			</Table.Header>

			<Table.Body>
				{!!issues?.length &&
					issues?.map((eachIssue) => {
						return (
							<Table.Row>
								<Table.Cell>
									{eachIssue.title}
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
					})}
			</Table.Body>
		</Table.Root>
	);
};

export default ListIssues;
