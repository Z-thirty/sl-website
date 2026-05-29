import { ProjectCard } from './ProjectCard'
import type { Project } from './types'

const sampleProjects: Project[] = [
  {
    id: '1',
    title: '个人品牌站',
    description: '使用 React + TypeScript + Tailwind CSS 构建的个人品牌网站，支持暗色模式切换',
    imageUrl: 'https://via.placeholder.com/600x400/1e293b/94a3b8?text=Project+1',
    githubUrl: 'https://github.com/username/sl-website',
  },
  {
    id: '2',
    title: '任务管理应用',
    description: '全栈任务管理应用，支持拖拽排序、实时同步和团队协作功能',
    imageUrl: 'https://via.placeholder.com/600x400/1e293b/94a3b8?text=Project+2',
    githubUrl: 'https://github.com/username/task-manager',
  },
  {
    id: '3',
    title: '天气预报仪表盘',
    description: '实时天气数据可视化仪表盘，支持多城市切换和 7 天预报',
    imageUrl: 'https://via.placeholder.com/600x400/1e293b/94a3b8?text=Project+3',
    githubUrl: 'https://github.com/username/weather-dashboard',
  },
  {
    id: '4',
    title: '开源 CLI 工具',
    description: '命令行效率工具，帮助开发者快速生成项目模板和自动化常用任务',
    imageUrl: 'https://via.placeholder.com/600x400/1e293b/94a3b8?text=Project+4',
    githubUrl: 'https://github.com/username/cli-tool',
  },
]

export function ProjectSection() {
  if (sampleProjects.length === 0) {
    return (
      <section id="projects" className="py-20 px-4 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-slate-600 dark:text-slate-400">暂无项目</p>
        </div>
      </section>
    )
  }

  return (
    <section id="projects" className="py-20 px-4 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 text-center mb-12">
          我的项目
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
