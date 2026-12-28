import { Icon } from "../../../components/ui/icon.component";
import { asdPosts } from "../services/data";

/** Publicaciones de ASD en LinkedIn como píldoras. */
export const AsdPosts = () => (
  <div className="posts">
    <span>
      <Icon name="in" />
      ASD on LinkedIn
    </span>
    {asdPosts.map((post) => (
      <a key={post.href} href={post.href} target="_blank" rel="noopener noreferrer">
        {post.label} ↗
      </a>
    ))}
  </div>
);
