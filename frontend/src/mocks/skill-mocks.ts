import { Code2, Database, Server, Wrench } from 'lucide-react';

const skillCategories = [
    {
        icon: Server,
        title: "Backend (.NET)",

        titleKey: "backend_dotnet",
        color: "#8fa888",
        skills: [
            "C#",
            ".NET Framework",
            ".NET Core / .NET 10",
            "REST APIs",
            "SOAP",
            "Microservices",
            "IIS",
            "Dapper",
            "Swagger / OpenAPI"
        ]
    },
    {
        icon: Code2,
        title: "Frontend",

        titleKey: "frontend",
        color: "#6b8e6f",
        skills: [
            "React",
            "Vite",
            "TypeScript",
            "JavaScript",
            "HTML",
            "SCSS"
        ]
    },
    {
        icon: Database,
        title: "Bazy danych",

        titleKey: "databases",
        color: "#d4a574",
        skills: [
            "MS SQL Server",
            "T-SQL",
            "PostgreSQL",
        ]
    },
    {
        icon: Wrench,
        title: "Narzędzia",

        titleKey: "tools",
        color: "#b89968",
        skills: [
            "Visual Studio",
            "Visual Studio Code",
            "Git",
            "Claude Code",
            "Docker",
            "Swagger"
        ]
    }
] as const;
export default skillCategories;

