import React from "react";
import { AiOutlineLoading } from "react-icons/ai";

interface LoadingProps {
  loading: boolean;
}

const Loading = ({ loading }: LoadingProps) => {
  return loading ? <AiOutlineLoading className="animate-spin" /> : null;
};

export default Loading;
