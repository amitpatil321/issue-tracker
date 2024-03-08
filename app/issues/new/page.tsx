import dynamic from "next/dynamic";

import Loading from "@/app/components/Loading";

const IssueForm = dynamic(() => import("@/app/issues/_component/IssueForm"), {
	ssr: false,
	loading: () => <Loading loading />,
});

const NewIssue = () => {
	return <IssueForm />;
};

export default NewIssue;
