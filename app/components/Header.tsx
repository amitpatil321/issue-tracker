"use client";
import Link from "next/link";
import React from "react";
import { FaBug } from "react-icons/fa";
import { useSession } from "next-auth/react";

import CONFIG from "@/app/constants/constants";

const Header = () => {
	const { data: session, status } = useSession();

	return (
		<nav className="flex space-x-4 h-16 border-b mb-5 px-5 items-center">
			<Link href="/">
				<FaBug size="24" />
			</Link>
			<div className="flex w-full justify-between">
				<div>
					<ul className="flex space-x-4">
						<li>
							<Link href="/">Home</Link>
						</li>
						<li>
							<Link href="/issues">Issues</Link>
						</li>
					</ul>
				</div>
				{status !== "loading" && (
					<div>
						{status === "authenticated" ? (
							<Link href={CONFIG.ROUTES.SIGNOUT}>Logout</Link>
						) : (
							<Link href={CONFIG.ROUTES.SIGNIN}>Login</Link>
						)}
					</div>
				)}
			</div>
		</nav>
	);
};

export default Header;
