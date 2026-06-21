import { SectionHeader } from "@/components/ui/SectionHeader";
import Link from "next/link";

const projects = [
  {
    category: "FinTech • UI/UX",
    title: "Lumina Banking App",
    metric: "+200% Growth",
    metricColor: "primary",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDOdeDnQEzUfF6_NwWUxhD3LqYe806Ev3_Mn39FcYuSopjrYb5jUibpjk0YYjDxJdOQh-HzlCoc6EOEmxsyt-PyGBM0uGSnAuf2lQzomTuQFQE56mnX2NQf3P7URf9yef8bBUHLz53e5phSB7NcEaceNMNbpga6pNUqI0j_wh3rTDDMoQNyGjeAnbkVyBY22DngRJujkIAy8Pk01k3Wst9ysQwy32n7MxUG4uJsMj2_opRHSBSgJjaKTOWHutG_UnqexOgkdPB3V9I",
  },
  {
    category: "SaaS • Web Dev",
    title: "Nexus Cloud Ops",
    metric: "40% Efficiency",
    metricColor: "secondary",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDzRXzrdhhGCTSIQI9ZDEExfsIZsnnnh5z6yBQO6dwkIJRSd4y141c4f2v4jo8Q5mRNjXfoRWBcjpm6KYtjc-l-MzvRk82ylei-hOL7j5W4dJ6AlsfKVRMzz00UFS8K1WgIfQIAwAUxB7WVfoQJLVVc88Qtz6DVcSSi8EXX5R_u-NDEedDw4yk38K6X05YGDByD36_fPD-8LbTVVztJBlDGDIHRKFqxkBPS9Qm2js0poIzi5tYpjd7iX5Mcggb5O7R4YcrlfU3Xehg",
  },
  {
    category: "E-commerce • Mobile",
    title: "Vogue Retail Pro",
    metric: "+150% Sales",
    metricColor: "primary",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCy0fb5fD0VA1N_tUNgQfyVoQKRcRvocM1iIFWn6XnrALdtLKl72Bdj8n0mtlZ5GA7JRkLSpHI5uKKWyFRfdWS_ezb3uY9Q1beuPzS33KZWLns_pBmXsyZeTsaLPqp3M9lBnDs3U0qI58AF-aedRTQ3s7rab19ZBUldPLJiFfVU07zDR_weByo6bTUTxy2LP6k37hOFCDkXpy5eWFqc7lCzwJ7D3MaLiC845jphF6-Zt2GyyRROwsI5Wmc2nKAZvmUdx-PMd_dM0v8",
  },
];

export function Portfolio() {
  return (
    <section className="py-[48px] max-w-[1320px] mx-auto px-[24px] md:px-[40px]">
      <div className="flex flex-col md:flex-row justify-between mb-8 md:mb-0 items-center md:gap-[16px]">
        <div>
          <SectionHeader
            label="SELECTED WORK"
            title="Proven Results"
            align="left"
          />
        </div>
        <Link
          href="/portfolio"
          className="text-[var(--primary)] font-bold border-b border-[var(--primary)] hover:text-[var(--secondary)] hover:border-[var(--secondary)] transition-all text-[14px] font-[family-name:var(--font-inter)]"
        >
          Browse Portfolio
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-[32px]">
        {projects.map((project) => (
          <div key={project.title} className="group cursor-pointer">
            <div className="overflow-hidden rounded-[16px] mb-[24px] border border-[rgba(67,70,86,0.1)]">
              <img
                className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-500"
                src={project.image}
                alt={project.title}
              />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[14px] font-[family-name:var(--font-inter)] font-bold mb-[4px] block text-[var(--primary)]">
                  {project.category}
                </span>
                <h4 className="text-[18px] font-[family-name:var(--font-sora)] font-bold text-[var(--on-surface)]">
                  {project.title}
                </h4>
              </div>
              <div className="bg-[rgba(46,91,255,0.2)] text-[var(--primary)] px-[8px] py-[4px] rounded text-[14px] font-bold font-[family-name:var(--font-inter)]">
                {project.metric}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
