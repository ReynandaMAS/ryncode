import ContentLayout from "../../components/ContentLayout";

const NotFound = () => {
  return (
    <ContentLayout>
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
        <h1 className="font-display text-7xl font-bold sm:text-8xl">
          <span className="text-gradient">404</span>
        </h1>
        <p className="text-sm text-slate-400">
          Page not found. Nothing to decode here.
        </p>
      </div>
    </ContentLayout>
  );
};

export default NotFound;