import { Status } from "@prisma/client";
import { Badge } from "@radix-ui/themes";

interface StatusBadgeProps {
	status: Status;
	className?: string;
}

const StatusBadge = ({ status, className }: StatusBadgeProps) => {
	const colors: { [key in Status]: string } = {
		OPEN: "red",
		IN_PROGRESS: "blue",
		CLOSED: "green",
	};

	return (
		<Badge color={colors[status] as any} className={className}>
			{status}
		</Badge>
	);
};

export default StatusBadge;
