import { Navigate, useLocation } from "react-router-dom";
import { AvatarImage } from "../../../components/ui/avatarImage.component";
import { DetailDialog, DetailInfo, DetailTitle, dialogImage } from "../../../components/ui/detailDialog.component";
import { SmartLink } from "../../../components/ui/smartLink.component";
import { interactive, pill } from "../../../components/ui/styles";
import { Tags } from "../../../components/ui/tags.component";
import { cx } from "../../../utils/generalFunctions.utils";
import { useCloseDetail } from "../../../hooks/useCloseDetail";
import { AsdPosts } from "../../experience/components/asdPosts.component";
import { asdPosts, careerChapters, careerPages } from "../../experience/services/data";
import { DetailActions } from "../../projects/components/detailActions.component";
import { detailPages } from "../services/pages.data";
import { DetailFigure } from "../services/interfaces";
import { StudiesTimeline } from "./studiesTimeline.component";
import { RichText } from "../../../components/ui/richText.component";

const Figure = ({ figure }: { figure: DetailFigure }) => {
  const image = (
    <img
      className={cx(dialogImage, "h-auto rounded-2xl border border-line")}
      src={figure.src}
      width={figure.width}
      height={figure.height}
      alt={figure.alt}
      loading="lazy"
      decoding="async"
    />
  );
  return (
    <figure className="pt-6">
      {figure.href ? (
        <a href={figure.href} target="_blank" rel="noopener noreferrer" className={interactive}>
          {image}
        </a>
      ) : (
        image
      )}
    </figure>
  );
};

/** Page detail (/experience, /experience/:role, /multimedia-engineering, /coding-design, /toolkit). */
export const PageDetail = () => {
  const { pathname } = useLocation();
  const close = useCloseDetail();
  const key = pathname.replace(/^\/|\/$/g, "");
  const page = detailPages[key];
  if (!page) return <Navigate to="/" replace />;
  const isCareer = key in careerPages;

  return (
    <DetailDialog key={key} onClose={close} labelledBy="modalHeading">
      <div className="relative float-left flex h-[180px] w-full items-center justify-around overflow-hidden bg-wash single:h-[122px]">
        <span className="absolute left-[9%] rotate-[-7deg] font-pen text-[36px] font-normal leading-[normal] text-brand single:left-[6%] single:max-w-[39%] single:text-[24px] single:leading-none tiny:text-[20px]">
          {page.scene}
        </span>
        <AvatarImage
          name={page.avatar}
          alt=""
          lazy={false}
          className="absolute right-[7%] top-0 max-h-[85dvh] w-[221px] object-contain object-[center_bottom] single:right-[9%] single:w-[146px] tiny:right-[1%]"
        />
      </div>
      <DetailInfo>
        {isCareer && (
          <div className="flex flex-wrap items-center gap-1.5 pb-6" role="navigation" aria-label="Career chapters">
            {careerChapters.map((chapter) => (
              <SmartLink
                key={chapter.href}
                href={chapter.href}
                aria-current={chapter.href === pathname ? "page" : undefined}
                className={cx(
                  pill,
                  "px-[11px] py-1.5 text-[14px] font-bold hover:bg-ink hover:text-contrast aria-[current=page]:bg-ink aria-[current=page]:text-contrast single:text-[13px]",
                )}
              >
                {chapter.label}
              </SmartLink>
            ))}
          </div>
        )}
        <DetailTitle id="modalHeading">{page.title}</DetailTitle>
        <p><RichText text={page.description} /></p>
        {page.intro?.map((text) => (
          <p key={text}><RichText text={text} /></p>
        ))}
        {page.facts && <Tags items={page.facts} className="pt-[18px]" />}
        {page.blocks.map((block) => (
          <div key={block.title}>
            <h3 className="pb-2 pt-7 text-[23px] font-bold leading-[1.15] tracking-[-0.05em] single:text-[20px]">
              {block.title}
            </h3>
            {block.meta && <Tags items={[block.meta]} className="pb-2" />}
            {block.paragraphs?.filter(Boolean).map((text) => (
              <p key={text}><RichText text={text} /></p>
            ))}
            {block.studies && <StudiesTimeline items={block.studies} />}
            {block.bullets && (
              <ul className="list-disc pt-2.5 pl-[1.1em] text-soft">
                {block.bullets.map((text, index) => (
                  <li
                    key={text}
                    className={cx(
                      "text-[17px] leading-[1.55] tracking-[-0.015em] marker:text-brand single:text-[15px]",
                      index > 0 && "pt-1.5",
                    )}
                  >
                    <RichText text={text} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
        {page.posts && <AsdPosts className="mt-6" />}
        {page.figures?.map((figure) => (
          <Figure key={figure.src} figure={figure} />
        ))}
        {page.posts && (
          <div className="grid grid-cols-3 gap-2.5 pt-4">
            {asdPosts.map((post, index) => (
              <a key={post.href} href={post.href} target="_blank" rel="noopener noreferrer" className={interactive}>
                <img
                  className={cx(dialogImage, "aspect-[16/10] h-full rounded-xl border border-line object-cover")}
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
      </DetailInfo>
    </DetailDialog>
  );
};
