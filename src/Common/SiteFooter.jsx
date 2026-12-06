import { Link } from "react-router-dom";

const social = [
  { icon: "fab fa-twitter", label: "Twitter" },
  { icon: "fab fa-facebook-f", label: "Facebook" },
  { icon: "fab fa-youtube", label: "YouTube" },
  { icon: "fab fa-linkedin-in", label: "LinkedIn" },
];

// Shared footer used by the client, freelancer and admin layouts.
// Each layout passes its own quickLinks: [{ label, to }]
export default function SiteFooter({ quickLinks = [] }) {
  return (
    <>
      {/* Footer Start */}
      <div
        className="container-fluid bg-dark text-light footer mt-5 py-5 wow fadeIn"
        data-wow-delay="0.1s"
      >
        <div className="container py-5">
          <div className="row g-5">
            <div className="col-lg-4 col-md-6">
              <h4 className="text-white mb-4">Freedom</h4>
              <p className="mb-4">
                Freedom connects skilled freelancers with customers who need
                work done, backed by secure payments and a support team that
                keeps every order on track.
              </p>
              <div className="d-flex pt-2">
                {social.map((s) => (
                  <a
                    key={s.label}
                    className="btn btn-square btn-outline-light rounded-circle me-2"
                    href="#"
                    aria-label={s.label}
                    onClick={(e) => e.preventDefault()}
                  >
                    <i className={s.icon} />
                  </a>
                ))}
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <h4 className="text-white mb-4">Quick Links</h4>
              {quickLinks.map((item) => (
                <Link key={item.to} className="btn btn-link" to={item.to}>
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="col-lg-4 col-md-12">
              <h4 className="text-white mb-4">Contact Us</h4>
              <p className="mb-2">
                <i className="fa fa-map-marker-alt me-3" />
                123 Street, Mumbai, India
              </p>
              <p className="mb-2">
                <i className="fa fa-phone-alt me-3" />
                +91 234 567 890
              </p>
              <p className="mb-2">
                <i className="fa fa-envelope me-3" />
                Freedom@gmail.com
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Footer End */}

      {/* Copyright Start */}
      <div className="container-fluid copyright py-4">
        <div className="container">
          <div className="row">
            <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
              © {new Date().getFullYear()} <strong>Freedom</strong>, All Rights
              Reserved.
            </div>
            <div className="col-md-6 text-center text-md-end">
              {/* Template credit: keep unless you hold a Credit Removal License from htmlcodex.com/credit-removal */}
              Designed By Akash Deep 
          
            </div>
          </div>
        </div>
      </div>
      {/* Copyright End */}
    </>
  );
}
