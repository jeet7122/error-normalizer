import {
    siNextdotjs,
    siReact,
    siTypescript,
    siNodedotjs,
    siTailwindcss,
    siPython,
    siRubyonrails,
    siJavascript,
    siRust
} from "simple-icons/icons";

const techs = [
    { name: "Next.js", icon: siNextdotjs },
    { name: "React", icon: siReact },
    { name: "TypeScript", icon: siTypescript },
    { name: "Rust", icon: siRust },
    { name: "JavaScript", icon: siJavascript },
    { name: "Node.js", icon: siNodedotjs },
    { name: "Tailwind CSS", icon: siTailwindcss },
    { name: "Python", icon: siPython },
    { name: "Ruby on Rails", icon: siRubyonrails}
];

function TechItem({ tech }: { tech: typeof techs[number] }) {
    return (
        <div className="flex items-center gap-3 text-white/30 hover:text-white/70 transition-colors">
      <span
          className="w-6 h-6 fill-current"
          aria-hidden
          dangerouslySetInnerHTML={{ __html: tech.icon.svg }}
      />
            <span className="text-2xl md:text-4xl font-semibold">
        {tech.name}
      </span>
        </div>
    );
}

export default function TechMarquee() {
    return (
        <div className="w-full py-12 border-y border-white/5 bg-black/20 backdrop-blur-sm overflow-hidden">
            <div className="flex space-x-14 animate-marquee whitespace-nowrap">
                {[...techs, ...techs].map((tech, i) => (
                    <TechItem key={i} tech={tech} />
                ))}
            </div>
        </div>
    );
}
