import SiteFooter from "../../Common/SiteFooter";

const links = [
  { label: "Manage Skills", to: "/admin/manageskills" },
  { label: "Freelancer Requests", to: "/admin/managerequests" },
  { label: "Projects", to: "/admin/mprojects" },
  { label: "Contracts", to: "/admin/managecontracts" },
  { label: "Payments", to: "/admin/managepayments" },
  { label: "Users", to: "/admin/manageusers" },
];

export default function AdFooter() {
  return <SiteFooter quickLinks={links} />;
}
