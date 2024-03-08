"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, TextField } from "@radix-ui/themes";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
// import SimpleMDE from "react-simplemde-editor";

import CONFIG from "@/app/constants/constants";
import MESSAGE from "@/app/constants/messages";

import Alert from "@/app/components/Alert";
import FormError from "@/app/components/FormError";
import Loading from "@/app/components/Loading";
import issueScheme from "@/app/schemas/validations";
import { createIssue, updateIssue } from "@/app/services/issues.api";
import { Issue } from "@prisma/client";
import { z } from "zod";

const SimpleMDE = dynamic(() => import("react-simplemde-editor"), {
	ssr: false,
});

import "easymde/dist/easymde.min.css";

// interface IssueForm {
//   title: String;
//   description: String;
// }

// OR we can infer above interface using existing scheme issueScheme

type IssueFormData = z.infer<typeof issueScheme>;

interface AlertProps {
	type: "error" | "success" | "info" | "warning";
	message: String;
}

interface Props {
	issue?: Issue;
}

const IssueForm = ({ issue }: Props) => {
	const [loading, setLoading] = useState(false);
	const [alert, setAlert] = useState<AlertProps | null>(null);
	const {
		register,
		control,
		handleSubmit,
		formState: { errors },
	} = useForm<IssueFormData>({
		resolver: zodResolver(issueScheme),
	});
	const router = useRouter();

	const onSubmit = async (data: IssueFormData) => {
		const validation = issueScheme.safeParse(data);
		if (validation.success) {
			setLoading(true);
			let response = null;
			if (issue) {
				response = await updateIssue(issue.id, data);
			} else {
				response = await createIssue(data);
			}
			setLoading(false);

			let expectedStatus = 201;
			if (issue) expectedStatus = 200;

			if (response.status === expectedStatus) {
				router.push(CONFIG.ROUTES.ISSUES);
				router.refresh(); // this will clean the cashe for given route and show fresh data
			} else setAlert({ type: "error", message: MESSAGE.ISSUE_CREATE_FAILED });
		}
	};

	return (
		<div className="max-w-4xl">
			{alert && <Alert type={alert.type} message={alert.message} />}
			<form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
				<TextField.Root>
					<TextField.Input
						defaultValue={issue?.title}
						placeholder="Issue title"
						{...register("title")}
					/>
				</TextField.Root>
				<FormError>{errors?.title?.message}</FormError>
				<Controller
					name="description"
					control={control}
					defaultValue={issue?.description}
					render={({ field }) => (
						<SimpleMDE placeholder="Issue description" {...field} />
					)}
				/>
				<FormError>{errors?.description?.message}</FormError>
				<Button disabled={loading}>
					<Loading loading={loading} />
					{issue ? "Update Issue" : "Save Issue"}
				</Button>
			</form>
		</div>
	);
};

export default IssueForm;
