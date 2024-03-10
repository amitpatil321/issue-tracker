"use client";
import Link from "next/link";
import React from "react";
import { FaBug } from "react-icons/fa";
import { useSession } from "next-auth/react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import * as Avatar from "@radix-ui/react-avatar";

import "./Header.css";
import CONFIG from "@/app/constants/constants";
import Loading from "@/app/components/Loading";

const Header = () => {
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
						<DropDown />
					</div>
				)}
			</div>
		</nav>
	);
};

const DropDown = () => {
	const { data: session, status } = useSession();

	if (status === "loading") return <Loading loading />;
	if (status === "unauthenticated")
		return <Link href={CONFIG.ROUTES.SIGNIN}>Login</Link>;

	return (
		<DropdownMenu.Root>
			<DropdownMenu.Trigger asChild>
				<button className="IconButton" aria-label="Customise options">
					<Avatar.Root className="AvatarRoot">
						<Avatar.Image
							className="AvatarImage"
							src={session?.user!.image!}
							alt={session?.user!.name!}
						/>
						<Avatar.Fallback className="AvatarFallback" delayMs={600}>
							{session?.user!.name![0]}
						</Avatar.Fallback>
					</Avatar.Root>
				</button>
			</DropdownMenu.Trigger>
			<DropdownMenu.Portal>
				<DropdownMenu.Content className="DropdownMenuContent" sideOffset={5}>
					<DropdownMenu.Item className="DropdownMenuItem">
						{session?.user?.name}
					</DropdownMenu.Item>
					<DropdownMenu.Item className="DropdownMenuItem">
						<Link href={CONFIG.ROUTES.SIGNOUT}>Logout</Link>
					</DropdownMenu.Item>
				</DropdownMenu.Content>
			</DropdownMenu.Portal>
		</DropdownMenu.Root>
	);
};

export default Header;
