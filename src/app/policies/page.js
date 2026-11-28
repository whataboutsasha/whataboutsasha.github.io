import { policies } from "@/content/site";
import { PoliciesPage } from "@/ui/PoliciesPage";

export const metadata = {
  title: `${policies.heading} | Treat.`,
  description: policies.intro,
};

export default function Policies() {
  return <PoliciesPage />;
}
