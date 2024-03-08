import React from "react";
import { AiOutlineLoading } from "react-icons/ai";

interface LoadingProps {
	loading: boolean;
}

const Loading = ({ loading }: LoadingProps) => {
	return loading ? (
		<div className="flex justify-center">
			<AiOutlineLoading className="animate-spin" />
		</div>
	) : null;
};

export default Loading;
