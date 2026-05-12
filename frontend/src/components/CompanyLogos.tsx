const CompanyLogos = () => {
  const companies = ["airbnb", "gettyimages", "amazon", "fiverr", "wish"];

  return (
    <section className="py-12 px-6">
      <div className="container mx-auto text-center">
        <p className="text-muted-foreground text-sm mb-8">
          Join the 2000+ companies we're already learn with
        </p>
        <div className="flex items-center justify-center gap-8 md:gap-16 flex-wrap">
          {companies.map((company) => (
            <span
              key={company}
              className="text-foreground/60 font-bold text-lg md:text-xl tracking-wide capitalize"
              style={{ fontFamily: "DM Serif Display, serif" }}
            >
              {company}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CompanyLogos;
