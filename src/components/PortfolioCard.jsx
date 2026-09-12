function PortofolioCard({ title, type, img, summary, stack = [], highlights = [], link }) {
  return (
    <div className="flex flex-col bg-slate-300 rounded-2xl overflow-hidden hover:border-neutral-600 transition-all duration-300 h-full">
      
      {/* Visual Preview - fixed height, konsisten untuk semua card */}
      <div className="relative h-44 w-full bg-neutral-950 overflow-hidden">
        <img
          src={img}
          alt={title}
          className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
        />

        {type && (
          <span className="absolute top-3 right-3 text-[11px] bg-slate-900/70 text-white font-bold border border-white/10 tracking-wide px-2.5 py-1 rounded-full backdrop-blur-md">
            {type}
          </span>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-brand-dark tracking-wide">{title}</h3>
          <p className="text-sm text-gray-900 mt-1">{summary}</p>

          {stack.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {stack.map((tech) => (
                <span
                  key={tech}
                  className="text-[11px] font-medium px-2 py-0.5 rounded bg-neutral-800 text-neutral-300 border border-neutral-700/60"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {highlights.length > 0 && (
            <ul className="mt-4 space-y-1.5 text-xs flex flex-col flex-1 text-gray-900">
              {highlights.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-brand-accent mt-0.5">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {link && (
          <div className="pt-4 border-t border-neutral-800/80">
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-900 hover:text-white transition"
            >
              View Source <span>↗</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default PortofolioCard