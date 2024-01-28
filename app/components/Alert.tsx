import React from "react";

import { Callout } from "@radix-ui/themes";
import { FaCheck, FaInfoCircle, FaExclamationTriangle } from "react-icons/fa";

interface AlertProps {
  type: "error" | "info" | "success" | "warning";
  message: String;
}

const Alert: React.FC<AlertProps> = ({ type, message }) => {
  const types = {
    error: { color: "red", icon: <FaExclamationTriangle /> },
    warning: { color: "yellow", icon: <FaExclamationTriangle /> },
    info: { color: "blue", icon: <FaInfoCircle /> },
    success: { color: "green", icon: <FaCheck /> },
  };
  const alert = types[type];

  return (
    <Callout.Root color={alert?.color} className="mb-2">
      <Callout.Icon>{alert?.icon}</Callout.Icon>
      <Callout.Text>{message || null}</Callout.Text>
    </Callout.Root>
  );
};

export default Alert;
