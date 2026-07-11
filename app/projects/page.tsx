export default function Projects() {
    return <div>
        <h1 className="font-semibold text-2xl mb-8 tracking-tighter">my projects</h1>

        <div className="grid grid-cols-2 gap-4">
            <ProjectCard title="My Portfolio" url="/portfolio" />
            <ProjectCard title="Portfolio Website" url="/portfolio-website" />
        </div>
    </div>
}