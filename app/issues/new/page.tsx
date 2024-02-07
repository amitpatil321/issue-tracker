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

import createIssueSchema from "@/app/constants/validations";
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
  const [validations, setValidations] = useState<AlertProps[]>([]);
  const { register, control, handleSubmit } = useForm<IssueForm>();
  const router = useRouter();

  const onSubmit = async (data: IssueForm) => {
    setValidations([]);
    const validation = createIssueSchema.safeParse(data);
    if (!validation.success) {
      let fieldErrors = validation.error.flatten()?.fieldErrors;
      for (const fieldName in fieldErrors) {
        const errorMessageArray =
          fieldErrors[fieldName as keyof typeof fieldErrors];
        if (Array.isArray(errorMessageArray) && errorMessageArray.length > 0) {
          setValidations((prev) => [
            ...(prev || []),
            { type: "error", message: errorMessageArray[0] },
          ]);
        }
      }
    } else {
      setLoading(true);
      let response = await axios.post(CONFIG.APIS.ISSUE, data);
      console.log(response);
      setLoading(false);
      if (response.status === 201) router.push(CONFIG.ROUTES.ISSUES);
      else setAlert({ type: "error", message: MESSAGE.ISSUE_CREATE_FAILED });
    }
  };

  console.log(validations);

  return (
    <div className="max-w-4xl">
      {alert && <Alert type={alert.type} message={alert.message} />}
      {validations &&
        validations?.map((each) => (
          <Alert type={each.type} message={each.message} />
        ))}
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
