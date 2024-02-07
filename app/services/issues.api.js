import axios from "@/app/helpers/axios";
import CONFIG from "@/app/constants/constants";

export async function createIssue(data) {
  return await axios.post(CONFIG.APIS.ISSUE, data);
}
