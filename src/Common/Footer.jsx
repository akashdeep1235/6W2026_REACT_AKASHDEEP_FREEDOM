import SiteFooter from "../../Common/SiteFooter";

const links = [
  { label: "Home", to: "/" },
  { label: "Post Project", to: "/projects" },
  { label: "Browse Bids", to: "/managebids" },
  { label: "Work", to: "/work" },
  { label: "Rate Freelancers", to: "/rate" },
  { label: "Contact Us", to: "/contact" },
];

export default function Footer() {
  return <SiteFooter quickLinks={links} />;
}
