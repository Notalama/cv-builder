import { useFormContext } from "react-hook-form";
import type { CvFormValues } from "../schema";

export default function CvBuilderPreview({ data }: { data: CvFormValues }) {
  
  return (
    <div className="w-full max-w-5xl mx-auto my-4 bg-white p-6 md:p-8 shadow-sm print:shadow-none print:my-0 print:p-0 text-slate-800 antialiased font-sans">
  
      <div className="flex flex-col md:flex-row gap-8 print:flex-row print:gap-8">
        
        <div className="w-full md:w-1/4 print:w-1/4 bg-slate-50 p-4 rounded-xl border border-slate-100 print:bg-slate-50 print:border-slate-200 shrink-0">
          
          <div className="mb-5 flex justify-start">
            <svg className="w-20 h-20 rounded-full border-2 border-blue-600 bg-slate-100 p-0.5" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="50" fill="#e2e8f0"/>
              <circle cx="50" cy="40" r="18" fill="#475569"/>
              <path d="M22 80 C22 62, 32 55, 50 55 C68 55, 78 62, 78 80 Z" fill="#475569"/>
            </svg>
          </div>

          <div className="mb-6">
            <h1 className="text-xl font-bold tracking-tight text-slate-900 leading-tight">{data.fullName}</h1>
            <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mt-1">{data.role}</p>
          </div>

          <div className="mb-6 break-inside-avoid">
            <div className="border-l-2 border-blue-600 pl-2 mb-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900">Contact Info</h2>
            </div>
            <div className="text-xs text-slate-600 space-y-1.5">
              <p><strong className="text-slate-800">Email:</strong> {data.email}</p>
              <p><strong className="text-slate-800">Phone:</strong> {data.phone}</p>
              <p><strong className="text-slate-800">Location:</strong> {data.location}</p>
              <p><strong className="text-slate-800">GitHub:</strong> {data.links?.split('/')[0]}</p>
              <p><strong className="text-slate-800">LinkedIn:</strong> {data.links?.split('/')[1]}</p>
            </div>
          </div>

          <div className="mb-6 break-inside-avoid">
            <div className="border-l-2 border-blue-600 pl-2 mb-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900">Languages</h2>
            </div>
            <div className="text-xs text-slate-600 space-y-1.5">
              {data.languages.map((language) => (
                <div className="flex justify-between" key={language.name}>
                  <span className="font-medium text-slate-800">{language.name}</span>
                  <span className="text-slate-500">{language.level}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-6 break-inside-avoid">
            <div className="border-l-2 border-blue-600 pl-2 mb-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900">Primary Skills</h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {data.primarySkills.split(',').map((skill) => (
                <span className="px-2 py-0.5 text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200 rounded" key={skill}>{skill}</span>
              ))}
            </div>
          </div>

          <div className="mb-6 break-inside-avoid">
            <div className="border-l-2 border-blue-600 pl-2 mb-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900">Secondary Skills</h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {data.secondarySkills?.split(',').map((skill) => (
                <span className="px-2 py-0.5 text-xs font-medium bg-slate-100 text-slate-700 rounded" key={skill}>{skill}</span>
              ))}
            </div>
          </div>

          <div className="mb-4 break-inside-avoid">
            <div className="border-l-2 border-blue-600 pl-2 mb-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900">Domains</h2>
            </div>
            <ul className="text-xs text-slate-600 space-y-1 list-disc list-inside">
              {data.domains.split(',').map((domain) => (
                <li key={domain}>{domain}</li>
              ))}
            </ul>
          </div>

        </div>

        <div className="w-full md:w-3/4 print:w-3/4 space-y-6">
          
          <div className="break-inside-avoid">
            <div className="border-b-2 border-slate-200 pb-1 mb-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">About Me & Experience Summary</h2>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              Performance-driven Lead Front-End Engineer with over 10 years of professional software architecture experience. Specialized in building highly scalable micro-frontend architectures, high-performance web spaces, and modular monorepo configurations. Proven track record of guiding cross-functional agile engineering groups, setting codebase health patterns, and optimizing bundle distribution sizes for enterprise products.
            </p>
          </div>

          <div className="break-inside-avoid">
            <div className="border-b-2 border-slate-200 pb-1 mb-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">Core Technical Principles</h2>
            </div>
            <ul className="text-sm text-slate-700 space-y-2 list-disc list-inside pl-1">
              <li><strong className="text-slate-900">Strict Type Safety & Code Completeness:</strong> Enforcing deep static analysis and clean design boundaries to minimize run-time crashes.</li>
              <li><strong className="text-slate-900">Modular Monorepos over Monoliths:</strong> Leveraging isolated encapsulation tracks for multi-team distribution speeds.</li>
              <li><strong className="text-slate-900">Performance-First Rendering:</strong> Obsession with Core Web Vitals, tree-shaking, smart caching, and payload budgeting.</li>
            </ul>
          </div>

          <div>
            <div className="border-b-2 border-slate-200 pb-1 mb-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">Selected Project Records</h2>
            </div>

            <div className="space-y-5">
              <div className="border-l-2 border-slate-300 pl-4 break-inside-avoid">
                <div className="flex justify-between items-start flex-wrap gap-1 mb-1">
                  <h3 className="text-sm font-bold text-slate-900">GlobalLogic Inc.</h3>
                  <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded print:p-0 print:bg-transparent">Nov 2024 - Present</span>
                </div>
                <p className="text-xs text-slate-500 mb-1.5"><strong className="font-semibold text-slate-700">Domain:</strong> Intelligent Railway Infrastructure & Condition Monitoring Systems</p>
                <p className="text-sm text-slate-700 leading-normal mb-2">
                  <strong className="font-semibold text-slate-800">Role & Description:</strong> Served as Senior Front-End Lead driving the visualization tracking interface processing high-speed LiDAR cloud captures and odometry arrays. Designed real-time geometric point charts mapping complex state conditions across hundreds of transport arrays.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100 rounded">React Three Fiber</span>
                  <span className="px-2 py-0.5 text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100 rounded">TypeScript</span>
                  <span className="px-2 py-0.5 text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100 rounded">Nx Monorepos</span>
                  <span className="px-2 py-0.5 text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100 rounded">Tailwind CSS</span>
                  <span className="px-2 py-0.5 text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100 rounded">Zustand</span>
                </div>
              </div>

              <div className="border-l-2 border-slate-300 pl-4 break-inside-avoid">
                <div className="flex justify-between items-start flex-wrap gap-1 mb-1">
                  <h3 className="text-sm font-bold text-slate-900">FinTech Nexus Suite</h3>
                  <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded print:p-0 print:bg-transparent">Jan 2022 - Oct 2024</span>
                </div>
                <p className="text-xs text-slate-500 mb-1.5"><strong className="font-semibold text-slate-700">Domain:</strong> Multi-Tenant Banking SaaS Portal</p>
                <p className="text-sm text-slate-700 leading-normal mb-2">
                  <strong className="font-semibold text-slate-800">Role & Description:</strong> Orchestrated migration from a legacy monolithic core into decentralized micro-frontends. Established core configuration modules shared across 6 decoupled global delivery branches, significantly dropping cross-team deployment blockers.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100 rounded">Angular</span>
                  <span className="px-2 py-0.5 text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100 rounded">Module Federation</span>
                  <span className="px-2 py-0.5 text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100 rounded">RxJS</span>
                  <span className="px-2 py-0.5 text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100 rounded">Cypress</span>
                  <span className="px-2 py-0.5 text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100 rounded">Sass</span>
                </div>
              </div>

              <div className="border-l-2 border-slate-300 pl-4 break-inside-avoid">
                <div className="flex justify-between items-start flex-wrap gap-1 mb-1">
                  <h3 className="text-sm font-bold text-slate-900">NextGen E-Comm Engine</h3>
                  <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded print:p-0 print:bg-transparent">Aug 2019 - Dec 2021</span>
                </div>
                <p className="text-xs text-slate-500 mb-1.5"><strong className="font-semibold text-slate-700">Domain:</strong> High-Volume Consumer E-Commerce Platform</p>
                <p className="text-sm text-slate-700 leading-normal mb-2">
                  <strong className="font-semibold text-slate-800">Role & Description:</strong> Re-architected checkout funnels and item detail modules. Implemented server-side content caching configurations on edge layers, resulting in a 40% uptick in organic search acquisition speeds and 14% higher conversion completion.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100 rounded">Next.js</span>
                  <span className="px-2 py-0.5 text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100 rounded">GraphQL</span>
                  <span className="px-2 py-0.5 text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100 rounded">Redux Toolkit</span>
                  <span className="px-2 py-0.5 text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100 rounded">Tailwind CSS</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}