import { permanentRedirect } from "next/navigation";

// Old address, kept so existing links still work.
export const dynamic = "force-dynamic";

export default function Page() {
  permanentRedirect("/#experience");
}
