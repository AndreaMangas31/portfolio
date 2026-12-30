import { Navigate, useParams } from "react-router-dom";
import { DetailDialog, DetailInfo, DetailTitle, dialogImage } from "../../../components/ui/detailDialog.component";
import { Tags } from "../../../components/ui/tags.component";
import { useCloseDetail } from "../../../hooks/useCloseDetail";
import { personalProjects } from "../services/data";
import { toolProjects } from "../services/tools";
import { ProjectDetailContent } from "../services/interfaces";
import { PrivateRepoNote } from "./privateRepoNote.component";
import { DetailActions } from "./detailActions.component";
import { cx } from "../../../utils/generalFunctions.utils";
import { ProjectCover, ProjectCoverImage } from "./projectCover.component";
import { projectCoverBox, projectCoverClasses } from "./projectCover.styles";
import { RichText } from "../../../components/ui/richText.component";
import { DemoVideo } from "./demoVideo.component";

const detailProjects: ProjectDetailContent[] = [...personalProjects, ...toolProjects];

/** Project detail at /projects/:slug (personal projects and tools). */
export const ProjectDetail = () => {
  const { slug } = useParams();
  const close = useCloseDetail();
  const project = detailProjects.find((item) => item.slug === slug);
  if (!project) return <Navigate to="/" replace />;

  // new stack + old portfolio tags, no dupes
  const tags = Array.from(new Set([...project.stack, ...(project.tags ?? [])]));

  return (
    <DetailDialog onClose={close} labelledBy="modalHeading">
      <div
        className={cx(
          projectCoverBox,
          projectCoverClasses[project.poster],
          "float-left max-h-[34vh] min-h-[145px] w-full rounded-none single:rounded-none",
          // demos keep their own ratio, so nothing gets cropped
          project.video && "aspect-[1.6] max-h-none bg-ink",
          // real screenshots keep their own ratio and skip the height cap, so nothing gets cropped
          project.previewFit === "contain" && "aspect-[1696/960] max-h-none",
        )}
        // the cover art is decorative, the video isn't (it has controls with motion off)
        aria-hidden={project.video ? undefined : true}
      >
        {project.video ? (
          <DemoVideo video={project.video} poster={project.cover?.still} />
        ) : project.cover ? (
          <ProjectCoverImage cover={project.cover} fit={project.previewFit} />
        ) : (
          <ProjectCover kind={project.poster} live />
        )}
      </div>
      <DetailInfo>
        <div className="pb-2 font-mono text-[13px] font-normal leading-[normal] text-brand">{project.period}</div>
        <DetailTitle id="modalHeading">{project.name}</DetailTitle>
        <p>
          <strong>{project.question}</strong>
        </p>
        <p><RichText text={project.summary} /></p>
        {project.description && <p><RichText text={project.description} /></p>}
        <Tags items={tags} className="pt-5" />
        {project.preview && (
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
        )}
        {project.isPrivate ? <PrivateRepoNote className="pt-[26px]" /> : <DetailActions links={project.links} />}
      </DetailInfo>
    </DetailDialog>
  );
};
