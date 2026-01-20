import Image from "next/image";
import Tag from "../tags/Tag";

const PostDetails = ({ post }) => {
  return (
    <article className="pt-3 mt-3 flex flex-col justify-center items-center bg-white">
      <Image
        src={post?.coverImage?.url}
        alt={post?.title}
        width={500}
        height={500}
        className="rounded-lg"
      />
      <h1 className="text-4xl font-bold pt-5">{post?.title}</h1>
      <h2 className="text-xl pb-3 pt-3">{post?.subtitle}</h2>
      <div className="flex mb-4">
        {post?.tags.map((tag) => (
          <Tag key={tag?.id} tag={tag} />
        ))}
      </div>
      <div
        className="post-details"
        dangerouslySetInnerHTML={{ __html: post?.content?.html }}
      />
    </article>
  );
};

export default PostDetails;
