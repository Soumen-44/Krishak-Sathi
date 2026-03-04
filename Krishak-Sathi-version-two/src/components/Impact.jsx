import {
  FaMobileAlt,
  FaGlobe,
  FaLanguage,
  FaChartLine,
} from "react-icons/fa";

const Impact = () => {
  return (
    <div className="bg-light py-5">
      <div className="container text-center">
        <h2 className="mb-4">Impact</h2>

        <div className="row">
          <div className="col-md-3">
            <FaMobileAlt size={30} />
            <p>Works on Basic Phones</p>
          </div>
          <div className="col-md-3">
            <FaGlobe size={30} />
            <p>No Internet Needed</p>
          </div>
          <div className="col-md-3">
            <FaLanguage size={30} />
            <p>Local Language Support</p>
          </div>
          <div className="col-md-3">
            <FaChartLine size={30} />
            <p>High Social Impact</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Impact;
