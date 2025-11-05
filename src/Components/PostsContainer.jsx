import PostCard from "./PostCard"

export default function PostsContainer({data}) {
    return (
        <div>
            {
                data.map((post) => (
                    <PostCard
                        title = {post.title}
                        body = {post.body}
                    />
                ))
            }
        </div>
    )
}