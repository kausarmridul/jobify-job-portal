import { categoryData } from "@/assets";
import Heading from "./Helper/Heading";
import JobCategoryCard from "./Helper/JobCategoryCard";

const JobCategory = () => {
  return (
    <div className="pt-20 pb-12">
      <Heading
        mainHeading="Popular Job Categories"
        subHeading="2020 jobs live - 293 added today."
      />
      <div className="w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-16 gap-8 items-center">
        {categoryData.map((category) => (
          <JobCategoryCard
            image={category.image}
            title={category.title}
            openPosition={category.position}
            key={category.id}
          />
        ))}
      </div>
    </div>
  );
};

export default JobCategory;
