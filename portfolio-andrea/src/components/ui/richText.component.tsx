import { Fragment } from "react";

interface RichTextProps {
  /** Text with key words marked as **this**. */
  text: string;
}

/** Renders **marked** words as <strong>, so long texts can be skimmed. */
export const RichText = ({ text }: RichTextProps) => (
  <>
    {text.split(/\*\*(.+?)\*\*/g).map((part, index) =>
      // odd parts are the ones that were between ** **
      index % 2 ? (
        <strong key={index} className="font-bold text-ink">
          {part}
        </strong>
      ) : (
        <Fragment key={index}>{part}</Fragment>
      ),
    )}
  </>
);
