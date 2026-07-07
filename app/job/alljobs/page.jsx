import { JobData } from "@/assets";
import JobCard from "@/components/Helper/JobCard";
import Link from "next/link";

const AllJobs = () => {
  return (
    <div className="my-12 w-[80%] mx-auto">
      <div className="mb-8">
        <h1 className="font-semibold">Show Result: {JobData.length} </h1>
      </div>
      <div className="grid gap-8">
        {JobData.map((job) => (
          <Link href={`/job/jobdetails/${job.id}`} key={job.id}>
            <JobCard job={job} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default AllJobs;
