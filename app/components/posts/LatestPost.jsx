import { getFormattedDate } from "@/utils";
import Image from "next/image";
import Link from "next/link";

const LatestPost = ({ post }) => {
  return (
    <Link href={`/blog/${post?.slug}`}>
      <article className="mt-4">
        <h3 className="text-xl font-semibold">{post?.title}</h3>
        <p className="text-gray-500">
          Posted on {getFormattedDate(post?.publishedAt)}
        </p>
        <Image
          src={post?.coverImage?.url}
          alt={post?.title}
          width={500}
          height={500}
          className="mt-4 object-cover rounded-md sm:w-full md:w-2/3 lg:w-2/3 xl:w-1/2 2xl:w-1/3"
        />
        <p className="mt-4 text-gray-700">{post?.brief}</p>
      </article>
    </Link>
  );
};

export default LatestPost;
