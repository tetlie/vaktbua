import { Fragment } from "react";

interface Props {
  title: string;
}

const PageTitle = ({ title }: Props) => {
  return (
    <div className="flex flex-col items-center justify-center w-full my-5 lg:my-10">
      <h1 className="type-title text-center [overflow-wrap:anywhere]">
        {/* Allow artist names separated by slashes to wrap between names. */}
        {title?.split("/").map((part, index) => (
          <Fragment key={index}>
            {index > 0 && (
              <>
                /<wbr />
              </>
            )}
            {part}
          </Fragment>
        ))}
      </h1>
    </div>
  );
};

export default PageTitle;
