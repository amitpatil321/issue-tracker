"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { TextField, Button, Text } from "@radix-ui/themes";
import { useForm, Controller } from "react-hook-form";
import SimpleMDE from "react-simplemde-editor";
import { AiOutlineLoading } from "react-icons/ai";
import { zodResolver } from "@hookform/resolvers/zod";

import MESSAGE from "@/app/constants/messages";
import axios from "@/app/services/axios";
import CONFIG from "@/app/constants/constants";

import createIssueSchema from "@/app/schemas/validations";
import "easymde/dist/easymde.min.css";
import FormError from "@/app/components/FormError";
import Alert from "@/app/components/Alert";
import { z } from "zod";

// interface IssueForm {
//   title: String;
//   description: String;
// }

// OR we can infer above interface using existing scheme createIssueSchema

type IssueForm = z.infer<typeof createIssueSchema>;

interface AlertProps {
  type: "error" | "success" | "info" | "warning";
  message: String;
}

const NewIssue = () => {
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState<AlertProps | null>(null);
  const [validations, setValidations] = useState<AlertProps[]>([]);
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<IssueForm>({
    resolver: zodResolver(createIssueSchema),
  });
  const router = useRouter();

  const onSubmit = async (data: IssueForm) => {
    setValidations([]);
    const validation = createIssueSchema.safeParse(data);
    if (validation.success) {
      setLoading(true);
      let response = await axios.post(CONFIG.APIS.ISSUE, data);
      console.log(response);
      setLoading(false);
      if (response.status === 201) router.push(CONFIG.ROUTES.ISSUES);
      else setAlert({ type: "error", message: MESSAGE.ISSUE_CREATE_FAILED });
    }
  };

  return (
    <div className="max-w-4xl">
      {alert && <Alert type={alert.type} message={alert.message} />}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <TextField.Root>
          <TextField.Input placeholder="Issue title" {...register("title")} />
        </TextField.Root>
        <FormError>{errors?.title?.message}</FormError>
        <Controller
          name="description"
          control={control}
          render={({ field }) => (
            <SimpleMDE placeholder="Issue description" {...field} />
          )}
        />
        <FormError>{errors?.description?.message}</FormError>
        <Button>
          {loading && <AiOutlineLoading className="animate-spin" />}
          Save Issue
        </Button>
      </form>
    </div>
  );
};

export default NewIssue;
