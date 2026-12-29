import { Navigate, useParams } from "react-router-dom";
import { DetailDialog, DetailInfo, DetailTitle, dialogImage } from "../../../components/ui/detailDialog.component";
import { Tags } from "../../../components/ui/tags.component";
import { useCloseDetail } from "../../../hooks/useCloseDetail";
import { personalProjects } from "../services/data";
import { DetailActions } from "./detailActions.component";
import { cx } from "../../../utils/generalFunctions.utils";
import { ProjectCover, ProjectCoverImage } from "./projectCover.component";
import { projectCoverBox, projectCoverClasses } from "./projectCover.styles";
import { RichText } from "../../../components/ui/richText.component";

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
        className={cx(projectCoverBox, projectCoverClasses[project.poster], "float-left max-h-[34vh] min-h-[145px] w-full rounded-none single:rounded-none")}
        aria-hidden="true"
      >
        {project.cover ? <ProjectCoverImage cover={project.cover} /> : <ProjectCover kind={project.poster} live />}
      </div>
      <DetailInfo>
        <div className="pb-2 font-mono text-[13px] font-normal leading-[normal] text-brand">{project.period}</div>
        <DetailTitle id="modalHeading">{project.name}</DetailTitle>
        <p>
          <strong>{project.question}</strong>
        </p>
        <p><RichText text={project.summary} /></p>
        <p><RichText text={project.description} /></p>
        <Tags items={tags} className="pt-5" />
        <figure className="pt-6">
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
