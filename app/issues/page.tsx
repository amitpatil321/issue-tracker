"use client";
import React from "react";
import { Button } from "@radix-ui/themes";
import { FaPlus } from "react-icons/fa";
import Link from "next/link";

import CONFIG from "@/app/constants/constants";

import ListIssues from "./list/page";

const Issue = () => {
	return (
		<div>
			<Button>
				<Link href={CONFIG.ROUTES.CREATE_ISSUE} className="flex items-center">
					<FaPlus width="16" height="16" />
					&nbsp;Add New
				</Link>
			</Button>
			<ListIssues />
		</div>
	);
};

export default Issue;
