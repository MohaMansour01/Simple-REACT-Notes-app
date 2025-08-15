import { useParams, useHistory } from "react-router-dom";
import useFetch from "./useFetch";
import NotFound from "./NotFound";

const BlogDetails = () => {
  const { id } = useParams();
  const history = useHistory();

  const { data: blog, error, isPending } = useFetch(`http://localhost:8000/blogs/${id}`);

  const handleDelete = () => {
    fetch(`http://localhost:8000/blogs/${blog.id}`, {
      method: 'DELETE'
    }).then(() => {
      history.push('/');
    });
  };

  if (isPending) return <div>Loading...</div>;

  if (error || !blog) return <NotFound />;

  return (
    <div className="blog-details">
      <article>
        <h2>{ blog.title }</h2>
        <p>Written by: { blog.author }</p>
        <div>{ blog.body }</div>
        <button onClick={handleDelete}>Delete Blog</button>
      </article>
    </div>
  );
};

export default BlogDetails;
