import { HTTP_STATUS_CODE } from "@/constants/status-codes";
import { ActionResult } from "@/types/action-result";

export default function getResponseError(error: ActionResult) {
  const { status, data } = error;

  switch (status) {
    case HTTP_STATUS_CODE.conflict:
      return `conflict: getMessageCode(${data.code})`
    case HTTP_STATUS_CODE.serverError:
      return "サーバー接続に失敗しました"
    case HTTP_STATUS_CODE.networkError:
      return "インターネット接続に失敗しました"
    default:
      return "不明なエラー"
  }
}
