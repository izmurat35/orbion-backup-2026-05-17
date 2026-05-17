const news: { title: string; summary: string }[] = [];

const NewsSection = () => {
  if (news.length === 0) return null;

  return (
    <section id="news" className="py-16 bg-background">
      <div className="echo-container">
        <h3 className="echo-heading-lg text-foreground mb-8">
          Radar News & Events
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {news.map((item) => (
            <a
              key={item.title}
              href="#"
              className="group block p-6 border border-border rounded hover:border-primary transition-colors"
            >
              <h4 className="font-bold text-foreground group-hover:text-primary transition-colors mb-3 leading-snug">
                {item.title}
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {item.summary}
              </p>
              <span className="text-primary text-sm font-semibold">
                Read More →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
