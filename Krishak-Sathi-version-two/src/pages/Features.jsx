import FeatureCard from "../components/FeatureCard";
import {
  FaClipboardList,
  FaSms,
  FaCloudSunRain,
  FaSeedling,
  FaBug,
  FaHeadset,
  FaUserCog,
  FaUniversity,
} from "react-icons/fa";

const Features = () => {
  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Project Features</h2>

      <div className="row g-4">
        <div className="col-md-4">
          <FeatureCard
            icon={<FaClipboardList />}
            title="Research & Planning"
            desc="Farmer surveys and MVP planning"
          />
        </div>

        <div className="col-md-4">
          <FeatureCard
            icon={<FaSms />}
            title="AI SMS Engine"
            desc="SMS based AI assistance"
          />
        </div>

        <div className="col-md-4">
          <FeatureCard
            icon={<FaCloudSunRain />}
            title="Weather Alerts"
            desc="Early warning system"
          />
        </div>

        <div className="col-md-4">
          <FeatureCard
            icon={<FaSeedling />}
            title="Crop Advisory"
            desc="AI crop recommendations"
          />
        </div>

        <div className="col-md-4">
          <FeatureCard
            icon={<FaBug />}
            title="Disease Detection"
            desc="Image based diagnosis"
          />
        </div>

        <div className="col-md-4">
          <FeatureCard
            icon={<FaHeadset />}
            title="Voice AI (IVR)"
            desc="Local language voice support"
          />
        </div>

        <div className="col-md-4">
          <FeatureCard
            icon={<FaUserCog />}
            title="Personalization"
            desc="Smart farmer profiles"
          />
        </div>

        <div className="col-md-4">
          <FeatureCard
            icon={<FaUniversity />}
            title="Market & Schemes"
            desc="Price alerts & govt benefits"
          />
        </div>
      </div>
    </div>
  );
};

export default Features;
