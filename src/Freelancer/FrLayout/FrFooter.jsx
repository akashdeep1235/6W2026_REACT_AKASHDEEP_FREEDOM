import SiteFooter from "../../Common/SiteFooter";

const links = [
  { label: "Home", to: "/freelancer/home" },
  { label: "Browse Projects", to: "/freelancer/bids" },
  { label: "My Contracts", to: "/freelancer/contracts" },
  { label: "Profile", to: "/freelancer/profile" },
  { label: "Contact Us", to: "/freelancer/contact" },
];

export default function FrFooter() {
  return <SiteFooter quickLinks={links} />;
}