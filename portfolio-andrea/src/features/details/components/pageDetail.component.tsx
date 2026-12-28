import { Navigate, useLocation } from "react-router-dom";
import "../details.css";
import { AvatarImage } from "../../../components/ui/avatarImage.component";
import { DetailDialog } from "../../../components/ui/detailDialog.component";
import { SmartLink } from "../../../components/ui/smartLink.component";
import { useCloseDetail } from "../../../hooks/useCloseDetail";
import { AsdPosts } from "../../experience/components/asdPosts.component";
import { asdPosts, careerChapters, careerPages } from "../../experience/services/data";
import { DetailActions } from "../../projects/components/detailActions.component";
import { detailPages } from "../services/pages.data";
import { DetailFigure } from "../services/interfaces";

const Figure = ({ figure }: { figure: DetailFigure }) => {
  const image = (
    <img src={figure.src} width={figure.width} height={figure.height} alt={figure.alt} loading="lazy" decoding="async" />
  );
  return (
    <figure className="shot">
      {figure.href ? (
        <a href={figure.href} target="_blank" rel="noopener noreferrer">
          {image}
        </a>
      ) : (
        image
      )}
    </figure>
  );
};

/** Ficha de página (/experience, /experience/:role, /multimedia-engineering, /coding-design, /toolkit). */
export const PageDetail = () => {
  const { pathname } = useLocation();
  const close = useCloseDetail();
  const key = pathname.replace(/^\/|\/$/g, "");
  const page = detailPages[key];
  if (!page) return <Navigate to="/" replace />;
  const isCareer = key in careerPages;

  return (
    <DetailDialog key={key} onClose={close} labelledBy="modalHeading">
      <div className="scene">
        <span>{page.scene}</span>
        <AvatarImage name={page.avatar} alt="" lazy={false} />
      </div>
      <div className="info">
        {isCareer && (
          <div className="links" role="navigation" aria-label="Career chapters">
            {careerChapters.map((chapter) => (
              <SmartLink key={chapter.href} href={chapter.href} aria-current={chapter.href === pathname ? "page" : undefined}>
                {chapter.label}
              </SmartLink>
            ))}
          </div>
        )}
        <h2 id="modalHeading">{page.title}</h2>
        <p>{page.description}</p>
        {page.intro?.map((text) => (
          <p key={text}>{text}</p>
        ))}
        {page.facts && <div className="tags facts">{page.facts.join(" · ")}</div>}
        {page.blocks.map((block) => (
          <div key={block.title} className="block">
            <h3>{block.title}</h3>
            {block.meta && <div className="tags">{block.meta}</div>}
            {block.paragraphs?.filter(Boolean).map((text) => (
              <p key={text}>{text}</p>
            ))}
            {block.bullets && (
              <ul>
                {block.bullets.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
        {page.posts && <AsdPosts />}
        {page.figures?.map((figure) => (
          <Figure key={figure.src} figure={figure} />
        ))}
        {page.posts && (
          <div className="postThumbs">
            {asdPosts.map((post, index) => (
              <a key={post.href} href={post.href} target="_blank" rel="noopener noreferrer">
                <img
                  src={post.thumbnail.src}
                  width={post.thumbnail.width}
                  height={post.thumbnail.height}
                  alt={`ASD LinkedIn post ${index + 1}`}
                  loading="lazy"
                  decoding="async"
                />
              </a>
            ))}
          </div>
        )}
        <DetailActions links={page.links} />
      </div>
    </DetailDialog>
  );
};
