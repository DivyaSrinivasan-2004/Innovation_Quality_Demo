
interface PlaceholderPageProps {
  title: string;
  description: string;
}

function PlaceholderPage({
  title,
  description,
}: PlaceholderPageProps) {
  return (
    <main className="min-h-screen bg-[#F8F6F1] flex flex-col items-center justify-center px-6 text-center">
      <h1 className="text-3xl md:text-5xl font-semibold text-[#26271F]">
        {title}
      </h1>

      <p className="mt-4 max-w-lg text-[#605E52]">
        {description}
      </p>
    </main>
  );
}

export default PlaceholderPage;
