import RouteLoading from "../../../components/loading/RouteLoading";
import { requestLang } from "../../../lib/requestLang";

export default function Loading() {
  return <RouteLoading lang={requestLang()} variant="portalForm" />;
}
