import { JobData } from "@/assets";
import { authOptions } from "@/auth";
import ApplyButton from "@/components/Helper/ApplyButton";
import JobCard from "@/components/Helper/JobCard";
import { getServerSession } from "next-auth";
import Link from "next/link";

const jobDetails = async ({ params }) => {
  const { id } = await params;
  const singlejob = JobData.find((job) => job.id.toString() === id);
  const session = await getServerSession(authOptions);
  const firstFourJob = JobData.filter((job) => job.id.toString() !== id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 4);
  return (
    <div className="mt-20 mb-12">
      <div className="block sm:flex items-center justify-between w-[80%] mx-auto">
        <div className="flex-[0.7]">
          <JobCard job={singlejob} />
        </div>
        {session && <ApplyButton />}
        {!session && (
          <Link href={"/signup"}>
            <button className="px-8 py-3 bg-emerald-600 rounded-lg text-white">
              Sign Up To Apply
            </button>
          </Link>
        )}
      </div>
      <div className="mt-16 w-[80%] mx-auto">
        <h1 className="text-xl font-semibold">Job Description</h1>
        <p className="mt-4 text-black/70">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat
          saepe optio quae ut accusantium quasi a, alias non voluptatum. Autem
          esse ex rerum perspiciatis expedita animi quae impedit commodi
          veritatis cumque quod sapiente exercitationem amet labore architecto
          nostrum numquam, ea dignissimos sed beatae id accusantium repellat
          dolores excepturi? Doloremque, totam.
        </p>
        <h1 className="text-xl font-semibold mt-8">Key Responsibilities</h1>
        <p className="mt-4 text-black/70">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat
          saepe optio quae ut accusantium quasi a, alias non voluptatum. Autem
          esse ex rerum perspiciatis expedita animi quae impedit commodi
          veritatis cumque quod sapiente exercitationem amet labore architecto
          nostrum numquam, ea dignissimos sed beatae id accusantium repellat
          dolores excepturi? Doloremque, totam.
        </p>
        <h1 className="text-xl font-semibold mt-8">Skills</h1>
        <ul>
          <li className="mt-4 text-black/70">React JS</li>
          <li className="mt-4 text-black/70">Next JS</li>
          <li className="mt-4 text-black/70">Tailwind CSS</li>
          <li className="mt-4 text-black/70">Typescript JS</li>
          <li className="mt-4 text-black/70">Next Auth</li>
        </ul>
        <h1 className="text-xl font-semibold mt-8">Related Job</h1>
        <div className="grid gap-8 mt-4">
          {firstFourJob.map((job) => (
            <Link href={`/job/jobdetails/${job.id}`} key={job.id}>
              <JobCard job={job} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default jobDetails;
