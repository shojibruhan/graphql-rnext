import { getFormattedDate } from "@/utils";
import Image from "next/image";
import Link from "next/link";
const PostCard = ({ post }) => {
  console.log(post);
  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden">
      <Link href={`/blog/${post?.slug}`}>
        <Image
          src={post?.coverImage?.url}
          alt={post?.title}
          width={500}
          height={500}
          className="object-cover w-full h-auto"
        />
        <h3 className="text-xl font-semibold">{post?.title}</h3>
        <p className="text-gray-500">
          Posted on {getFormattedDate(post?.publishedAt)}
        </p>
        <p className="mt-4 text-gray-700">{post?.brief}</p>
      </Link>
    </div>
  );
};

export default PostCard;
