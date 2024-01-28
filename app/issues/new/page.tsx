"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { TextField, Button } from "@radix-ui/themes";
import { useForm, Controller } from "react-hook-form";
import SimpleMDE from "react-simplemde-editor";
import { AiOutlineLoading } from "react-icons/ai";

import MESSAGE from "@/app/constants/messages";
import axios from "@/app/services/axios";
import CONFIG from "@/app/constants/constants";

import "easymde/dist/easymde.min.css";
import Alert from "@/app/components/Alert";

interface IssueForm {
  title: String;
  description: String;
}

interface AlertProps {
  type: "error" | "success" | "info" | "warning";
  message: String;
}

const NewIssue = () => {
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState<AlertProps | null>(null);
  const { register, control, handleSubmit } = useForm<IssueForm>();
  const router = useRouter();

  const onSubmit = async (data: IssueForm) => {
    setLoading(true);
    let response = await axios.post(CONFIG.APIS.ISSUE, data);
    console.log(response);
    setLoading(false);
    if (response.status === 201) router.push(CONFIG.ROUTES.ISSUES);
    else setAlert({ type: "error", message: MESSAGE.ISSUE_CREATE_FAILED });
  };

  return (
    <div className="max-w-4xl">
      {alert && <Alert type={alert.type} message={alert.message} />}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <TextField.Root>
          <TextField.Input placeholder="Issue title" {...register("title")} />
        </TextField.Root>
        <Controller
          name="description"
          control={control}
          render={({ field }) => (
            <SimpleMDE placeholder="Issue description" {...field} />
          )}
        />
        <Button>
          {loading && <AiOutlineLoading className="animate-spin" />}
          Save Issue
        </Button>
      </form>
    </div>
  );
};

export default NewIssue;
