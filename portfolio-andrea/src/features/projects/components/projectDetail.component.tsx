import { Navigate, useParams } from "react-router-dom";
import { DetailDialog } from "../../../components/ui/detailDialog.component";
import { Tags } from "../../../components/ui/tags.component";
import { useCloseDetail } from "../../../hooks/useCloseDetail";
import { personalProjects } from "../services/data";
import { DetailActions } from "./detailActions.component";
import { PosterArt } from "./posters.component";

/** Ficha de un proyecto en /projects/:slug. */
export const ProjectDetail = () => {
  const { slug } = useParams();
  const close = useCloseDetail();
  const project = personalProjects.find((item) => item.slug === slug);
  if (!project) return <Navigate to="/" replace />;

  // Une el stack del rediseño con las etiquetas del portfolio anterior, sin repetir.
  const tags = Array.from(new Set([...project.stack, ...(project.tags ?? [])]));

  return (
    <DetailDialog onClose={close} labelledBy="modalHeading">
      <div className={`poster ${project.poster}`} aria-hidden="true">
        <PosterArt kind={project.poster} />
      </div>
      <div className="info">
        <div className="period">{project.period}</div>
        <h2 id="modalHeading">{project.name}</h2>
        <p>
          <strong>{project.question}</strong>
        </p>
        <p>{project.summary}</p>
        <p>{project.description}</p>
        <Tags items={tags} />
        <figure className="shot">
          <img
            src={project.preview.src}
            width={project.preview.width}
            height={project.preview.height}
            alt={project.preview.alt}
            loading="lazy"
            decoding="async"
          />
        </figure>
        <DetailActions links={project.links} />
      </div>
    </DetailDialog>
  );
};
