"use client";
import React from "react";
import { TextField } from "@radix-ui/themes";
const Issue = () => {
  return (
    <TextField.Root>
      <TextField.Input placeholder="Search the docs…" />
    </TextField.Root>
  );
};

export default Issue;
