import { Link, useNavigate, useParams } from "react-router-dom";
import ProjectService from "../../Services/ProjectService";
import { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify"

import BidService from "../../Services/BidService";
import AuthService from "../../Services/AuthService";
import Bids from "./Bids";

export default function AddBids() {
  const [bidamount, setBidamount] = useState("")
  const [proposal, setProposal] = useState("")

  const [projectId, setProjectId] = useState("")
  const [bids, SetBids] = useState([])
  const MAX_AMOUNT = 10000000;
  const MIN_PROPOSAL = 20;
  const MAX_PROPOSAL = 1000;
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const [project, setProject] = useState([])
  const [loading, setLoading] = useState(false)
  const { id } = useParams();

  function validateField(name, value) {
    if (name === "bidamount") {
      if (value === "") return "Bid amount is required";
      const amount = Number(value);
      if (Number.isNaN(amount)) return "Enter a valid number";
      if (amount <= 0) return "Bid amount must be greater than 0";
      if (amount > MAX_AMOUNT) return "Bid amount is too large";
      if (!/^\d+(\.\d{1,2})?$/.test(value)) return "Use at most 2 decimal places";
    }
    if (name === "proposal") {
      const text = value.trim();
      if (!text) return "Proposal is required";
      if (text.length < MIN_PROPOSAL)
        return `Proposal must be at least ${MIN_PROPOSAL} characters`;
      if (text.length > MAX_PROPOSAL)
        return `Proposal must be under ${MAX_PROPOSAL} characters`;
    }
    return "";
  }

  function handleBlur(name, value) {
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  }

  const nav = useNavigate()

  async function getProjects() {
    e.preventDefault();
    if (submitting) return;

    const newErrors = {
      bidamount: validateField("bidamount", bidamount),
      proposal: validateField("proposal", proposal),
    };
    setErrors(newErrors);
    if (newErrors.bidamount || newErrors.proposal) {
      toast.error("Please correct the highlighted fields");
      return;
    }
    try {
      setLoading(true)
      const data = await ProjectService.all();
      console.log(data);
      setProject(data);
    }
    catch (err) {
      console.log(err)
    }
    finally {
      setLoading(false)
    }
  }
  useEffect(() => {
    getProjects()
  }, [])

  async function addBid(e) {
    e.preventDefault()

    try {
      let payload = {
        bidamount: bidamount,
        proposal: proposal,
        projectId: projectId,
        freelancerId: AuthService.getUid()


      }
      console.log(payload);

      await BidService.add(payload)

      toast.success("Bid added")
      setTimeout(() => {
        nav(-1);
      }, 1500);
    }
    catch (err) {
      console.log("Error:", err)
      toast.error("Error adding Bid ")
    }



  }
  useEffect(() => {
    setProjectId(id);

  }, [id]);
  return (
    <>
      <div
        className="container-fluid page-header py-5 mb-5 wow fadeIn"
        data-wow-delay="0.1s"
      >
        <div className="container text-center py-5">
          <h1 className="display-3 text-white mb-4 animated slideInDown">
            Add Bid
          </h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item">
                <Link to="#">Home</Link>
              </li>
              <li className="breadcrumb-item">
                <Link to="#">Bids</Link>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                Add Bid
              </li>
            </ol>
          </nav>
        </div>
      </div>
      <div className="d-flex justify-content-center mt-2">
        <div className="col-lg-7">
          <form onSubmit={addBid} className="">

            <div className="mb-4">
              <input
                type="number"
                className={`w-100 form-control border-0 py-3 ${errors.bidamount ? "is-invalid" : ""}`}
                placeholder="Enter Bid Amount"
                min="1"
                step="0.01"
                value={bidamount}
                onChange={(e) => setBidamount(e.target.value)}
                onBlur={(e) => handleBlur("bidamount", e.target.value)}
                onKeyDown={(e) => {
                  if (["e", "E", "+", "-"].includes(e.key)) e.preventDefault();
                }}
              />
              {errors.bidamount && (
                <div className="invalid-feedback d-block">{errors.bidamount}</div>
              )}
            </div>

            <div className="mb-4">
              <textarea
                className={`w-100 form-control border-0 py-3 ${errors.proposal ? "is-invalid" : ""}`}
                placeholder="Enter Proposal"
                rows={5}
                maxLength={MAX_PROPOSAL}
                value={proposal}
                onChange={(e) => setProposal(e.target.value)}
                onBlur={(e) => handleBlur("proposal", e.target.value)}
              />
              <div className="d-flex justify-content-between">
                <div className="invalid-feedback d-block">{errors.proposal}</div>
                <small className="text-muted">{proposal.length}/{MAX_PROPOSAL}</small>
              </div>
            </div>

            <button
              className="w-100 btn form-control border-secondary py-3 bg-white text-primary"
              type="submit"
              disabled={submitting}
            >
              {submitting ? "Please Wait..." : "Submit"}
            </button>
          </form>
        </div>
      </div>




    </>

  )
}
