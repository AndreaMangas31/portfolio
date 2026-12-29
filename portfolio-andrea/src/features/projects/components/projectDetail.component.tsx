import { Navigate, useParams } from "react-router-dom";
import { DetailDialog, DetailInfo, DetailTitle, dialogImage } from "../../../components/ui/detailDialog.component";
import { Tags } from "../../../components/ui/tags.component";
import { useCloseDetail } from "../../../hooks/useCloseDetail";
import { personalProjects } from "../services/data";
import { DetailActions } from "./detailActions.component";
import { cx } from "../../../utils/generalFunctions.utils";
import { PosterArt } from "./posters.component";
import { posterBox, posterClasses } from "./posters.styles";

/** Project detail at /projects/:slug. */
export const ProjectDetail = () => {
  const { slug } = useParams();
  const close = useCloseDetail();
  const project = personalProjects.find((item) => item.slug === slug);
  if (!project) return <Navigate to="/" replace />;

  // new stack + old portfolio tags, no dupes
  const tags = Array.from(new Set([...project.stack, ...(project.tags ?? [])]));

  return (
    <DetailDialog onClose={close} labelledBy="modalHeading">
      <div
        className={cx(posterBox, posterClasses[project.poster], "float-left max-h-[34vh] min-h-[145px] w-full rounded-none single:rounded-none")}
        aria-hidden="true"
      >
        <PosterArt kind={project.poster} live />
      </div>
      <DetailInfo>
        <div className="mb-2 font-mono text-[13px] font-normal leading-[normal] text-brand">{project.period}</div>
        <DetailTitle id="modalHeading">{project.name}</DetailTitle>
        <p>
          <strong>{project.question}</strong>
        </p>
        <p>{project.summary}</p>
        <p>{project.description}</p>
        <Tags items={tags} className="mt-5" />
        <figure className="mt-6">
          <img
            className={cx(dialogImage, "h-auto rounded-2xl border border-line")}
            src={project.preview.src}
            width={project.preview.width}
            height={project.preview.height}
            alt={project.preview.alt}
            loading="lazy"
            decoding="async"
          />
        </figure>
        <DetailActions links={project.links} />
      </DetailInfo>
    </DetailDialog>
  );
};
