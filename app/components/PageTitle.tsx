interface Props {
  title: string;
}

const PageTitle = ({ title }: Props) => {
  return (
    <div className="flex flex-col items-center justify-center w-full my-5 lg:my-10">
      <h1 className="type-title text-center [overflow-wrap:anywhere]">{title}</h1>
    </div>
  );
};

export default PageTitle;
