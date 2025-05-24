"use client";
import * as Avatar from "@radix-ui/react-avatar";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { FaBug } from "react-icons/fa";

import CONFIG from "@/app/constants/constants";
import { Skeleton } from "@radix-ui/themes";
import "./Header.css";

const Header = () => {
	return (
		<nav className="flex items-center space-x-4 mb-5 px-5 border-b h-16">
			<Link href="/">
				<FaBug size="24" />
			</Link>
			<div className="flex justify-between w-full">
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
				<DropDown />
			</div>
		</nav>
	);
};

const DropDown = () => {
	const { data: session, status } = useSession();

	// if (status === "loading") return <Loading loading />;
	if (status === "loading") return <Skeleton>Loading</Skeleton>;
	if (status === "unauthenticated" || !session?.user)
		// return (
		// 	<button onClick={() => signIn("google", { callbackUrl: "/" })}>
		// 		Login
		// 	</button>
		// );
		return <Link href={CONFIG.ROUTES.SIGNIN}>Login</Link>;

	const { image, name } = session.user;

	return (
		<DropdownMenu.Root>
			<DropdownMenu.Trigger asChild>
				<button className="IconButton" aria-label="User menu">
					<Avatar.Root className="AvatarRoot">
						<Avatar.Image
							className="AvatarImage"
							src={image ?? "/default-avatar.png"}
							alt={name ?? "User"}
							referrerPolicy="no-referrer"
						/>
						<Avatar.Fallback className="AvatarFallback" delayMs={600}>
							{name?.[0] ?? "?"}
						</Avatar.Fallback>
					</Avatar.Root>
				</button>
			</DropdownMenu.Trigger>
			<DropdownMenu.Portal>
				<DropdownMenu.Content className="DropdownMenuContent" sideOffset={5}>
					<DropdownMenu.Item className="DropdownMenuItem">
						{name}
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
