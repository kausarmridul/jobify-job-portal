import { JobData } from "@/assets";
import Heading from "./Helper/Heading";
import Link from "next/link";
import JobCard from "./Helper/JobCard";

const FeaturedJobs = () => {
  return (
    <div className="pt-20 pb-12">
      <Heading
        mainHeading={"Featured Jobs"}
        subHeading={"Know your worth and find the job that qualify your life"}
      />
      <div className="mt-12 w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        {JobData.map((job) => (
          <Link href={`/job/jobdetails/${job.id}`} key={job.id}>
            <JobCard job={job} />
          </Link>
        ))}
      </div>
      <Link href={"/job/alljobs"}>
        <div className="text-center mt-12">
          <button className="px-8 py-2 font-semibold hover:bg-blue-900 transition-all duration-300 bg-blue-700 rounded-lg text-white">
            View All Job
          </button>
        </div>
      </Link>
    </div>
  );
};

export default FeaturedJobs;
