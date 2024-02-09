import { Status } from "@prisma/client";
import React from "react";
import { Badge } from "@radix-ui/themes";

interface StatusBadgeProps {
	status: Status;
}

const StatusBadge = ({ status }: StatusBadgeProps) => {
	const colors: { [key in Status]: string } = {
		OPEN: "red",
		IN_PROGRESS: "blue",
		CLOSED: "green",
	};

	return <Badge color={colors[status]}>{status}</Badge>;
};

export default StatusBadge;
