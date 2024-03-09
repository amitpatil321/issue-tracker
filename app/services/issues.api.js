import axios from "@/app/helpers/axios";
import CONFIG from "@/app/constants/constants";

export async function createIssue(data) {
	return await axios.post(CONFIG.APIS.ISSUE, data);
}

export async function updateIssue(issueId, data) {
	return await axios.patch(`${CONFIG.APIS.ISSUE}/${issueId}`, data);
}

export async function deleteIssue(issueId) {
	return await axios.delete(`${CONFIG.APIS.ISSUE}/${issueId}`);
}
