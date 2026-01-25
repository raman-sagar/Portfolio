export const CarouselCard = ({header, content, runURL, sourceURL }) => {
  return (
    <div className="card border border-fuchsia-500 ">
      <h1 className="text-purple-500 font-bold text-2xl text-center">{header}</h1>
      <section className="cardText border-emerald-100">{content}</section>
      <div className="flex justify-between ">
        <a href={runURL} target="_blank" className="run-button">
          Run Code
        </a>
        <a href={sourceURL} target="_blank" className="code-button">
          Source Code
        </a>
      </div>
    </div>
  );
};
