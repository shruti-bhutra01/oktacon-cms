const date = "2026-12-24";
const makeContent = (id,title,slug,status,category,author,updated,description,extra={}) => ({
  id,title,slug,status,category,author,updated,description,seoTitle:title,seoDescription:description.slice(0,160),
  canonical:"",ogTitle:title,ogDescription:description.slice(0,160),ogImage:"",image:"",tags:"",schedule:"",
  body: "<p>"+description+"</p>",blocks:[], ...extra,
});

export const seed = {
  pages: [
    makeContent("p1","Home","", "Published","Website","Alex Morgan","2026-12-24","Developer resources, technical insights and product information.", {image:"/media/workspace.webp"}),
    makeContent("p2","About us","about","Published","Website","Alex Morgan","2026-12-23","Meet Oktacon and learn about our approach to software solutions."),
    makeContent("p3","Product documentation","docs","Published","Documentation","Maya Patel","2026-12-22","Technical documentation for Oktacon products."),
    makeContent("p4","Developer training","training","Published","Learning","Maya Patel","2026-12-21","Explore training programs and practical workshops.",{image:"/media/training.webp"}),
    makeContent("p5","Contact us","contact","Draft","Website","Jordan Lee","2026-12-20","Contact the Oktacon team for product questions and support."),
    makeContent("p6","Downloads","downloads","Draft","Website","Alex Morgan","2026-12-19","Software and resource downloads."),
  ],
  articles: [
    makeContent("a1","Engineering reliable LLM applications for production","reliable-llm-applications","Published","AI Engineering","Maya Patel",date,"A practical approach to grounding, evaluating and monitoring language-model applications.",{image:"/media/workspace.webp",tags:"AI, engineering"}),
    makeContent("a2","Diagnosing slow PostgreSQL queries as data grows","postgresql-query-performance","Published","Data Engineering","Jordan Lee","2026-12-23","Read query plans, identify cardinality errors and improve access patterns.",{image:"/media/03.webp",tags:"PostgreSQL, performance"}),
    makeContent("a3","Releasing software safely with progressive delivery","progressive-delivery","Published","Cloud & DevOps","Alex Morgan","2026-12-22","Reduce deployment risk through staged rollouts and reversible changes.",{image:"/media/08.webp"}),
    makeContent("a4","Building edge applications for unreliable networks","resilient-edge-computing","Draft","Software Architecture","Maya Patel","2026-12-21","Design local processing, buffered synchronization and recovery strategies.",{image:"/media/05.webp"}),
    makeContent("a5","Contract testing for APIs that evolve independently","api-contract-testing","Published","Software Architecture","Jordan Lee","2026-12-20","Catch interface changes before dependent services are affected.",{image:"/media/10.webp"}),
    makeContent("a6","Secure software supply chains","software-supply-chain","Draft","Cloud & DevOps","Alex Morgan","2026-12-18","Protect software build pipelines and artifact provenance."),
  ],
  categories: [
    {id:"c1",name:"Website",slug:"website",parent:"",description:"General site pages"},
    {id:"c2",name:"AI Engineering",slug:"ai-engineering",parent:"",description:"Production AI and machine learning"},
    {id:"c3",name:"Data Engineering",slug:"data-engineering",parent:"",description:"Databases and data infrastructure"},
    {id:"c4",name:"Cloud & DevOps",slug:"cloud-devops",parent:"",description:"Cloud operations and delivery"},
    {id:"c5",name:"Software Architecture",slug:"software-architecture",parent:"",description:"Architecture and engineering"},
    {id:"c6",name:"Documentation",slug:"documentation",parent:"c1",description:"Product resources"},
    {id:"c7",name:"Learning",slug:"learning",parent:"c1",description:"Training and education"},
  ],
  media: [
    {id:"m1",name:"Developer workspace.webp",src:"/media/workspace.webp",type:"Image",size:122452,updated:date,alt:"Developer at a workstation"},
    {id:"m2",name:"Robotics training.webp",src:"/media/training.webp",type:"Image",size:152908,updated:"2026-12-23",alt:"Robotics training laboratory"},
    {id:"m3",name:"Data center.webp",src:"/media/03.webp",type:"Image",size:71730,updated:"2026-12-22",alt:"Data center equipment"},
    {id:"m4",name:"Industrial edge devices.webp",src:"/media/05.webp",type:"Image",size:41044,updated:"2026-12-20",alt:"Industrial equipment"},
    {id:"m5",name:"Deployment workspace.webp",src:"/media/08.webp",type:"Image",size:45280,updated:"2026-12-19",alt:"Developer deploying software"},
    {id:"m6",name:"Testing lab.webp",src:"/media/10.webp",type:"Image",size:57418,updated:"2026-12-18",alt:"Software testing lab"},
  ],
  menus: [
    {id:"n1",label:"Home",url:"/",visible:true,parent:""},
    {id:"n2",label:"Blog",url:"/blog",visible:true,parent:""},
    {id:"n3",label:"Docs",url:"/docs",visible:true,parent:""},
    {id:"n4",label:"Downloads",url:"/downloads",visible:true,parent:""},
    {id:"n5",label:"Training",url:"/training",visible:true,parent:""},
  ],
  users:[
    {id:"u1",name:"Alex Morgan",email:"alex@example.com",role:"Administrator",status:"Active",initials:"AM",lastActive:date},
    {id:"u2",name:"Maya Patel",email:"maya@example.com",role:"Editor",status:"Active",initials:"MP",lastActive:date},
    {id:"u3",name:"Jordan Lee",email:"jordan@example.com",role:"Author",status:"Active",initials:"JL",lastActive:"2026-12-23"},
    {id:"u4",name:"Sam Rivera",email:"sam@example.com",role:"Viewer",status:"Inactive",initials:"SR",lastActive:"2026-12-18"},
  ],
  roles:[
    {id:"r1",name:"Administrator",permissions:["View content","Create content","Edit content","Publish content","Delete content","Manage media","Manage users","Manage settings","View analytics"]},
    {id:"r2",name:"Editor",permissions:["View content","Create content","Edit content","Publish content","Manage media","View analytics"]},
    {id:"r3",name:"Author",permissions:["View content","Create content","Edit content","Manage media"]},
    {id:"r4",name:"Viewer",permissions:["View content","View analytics"]},
  ],
  settings:{
    siteName:"Oktacon blog",siteUrl:"",description:"Technical articles, documentation and developer training.",timezone:"Asia/Kolkata",language:"English",
    logo:"",favicon:"",contactEmail:"",contactPhone:"",address:"",linkedin:"",twitter:"",github:"",
    emailHost:"",emailPort:"587",emailSender:"",emailTls:true,sessionTimeout:"30",twoFactor:false,apiUrl:"",corsOrigin:"",backupFrequency:"Weekly",
    seoTitle:"Oktacon blog",seoDescription:"Technical articles, product documentation and developer training.",canonical:"",ogTitle:"Oktacon blog",ogDescription:"Engineering insights and developer resources.",ogImage:"",
    robots:"User-agent: *\nAllow: /",sitemap:true,
  },
  notifications:[
    {id:"nt1",title:"Article published",detail:"Engineering reliable LLM applications is published in this workspace.",time:"Today",read:false},
    {id:"nt2",title:"Media uploaded",detail:"Robotics training image added to the library.",time:"Yesterday",read:false},
    {id:"nt3",title:"Draft ready for review",detail:"Contact us page is available for editing.",time:"Yesterday",read:true},
  ],
  activity:[
    {id:"l1",name:"Maya Patel",action:"Published article",subject:"Engineering reliable LLM applications",time:"Today, 10:24 AM",kind:"publish"},
    {id:"l2",name:"Alex Morgan",action:"Updated page",subject:"Home",time:"Today, 9:40 AM",kind:"edit"},
    {id:"l3",name:"Jordan Lee",action:"Uploaded media",subject:"Data center.webp",time:"Yesterday",kind:"media"},
    {id:"l4",name:"Maya Patel",action:"Saved draft",subject:"Developer training",time:"Yesterday",kind:"draft"},
  ],
};
export const permissions = ["View content","Create content","Edit content","Publish content","Delete content","Manage media","Manage users","Manage settings","View analytics"];
export const traffic = {
  "7 days": [
    {day:"Mon",views:1100,visitors:730},{day:"Tue",views:1640,visitors:1000},{day:"Wed",views:1450,visitors:920},
    {day:"Thu",views:2230,visitors:1440},{day:"Fri",views:1980,visitors:1250},{day:"Sat",views:2770,visitors:1730},{day:"Sun",views:2510,visitors:1580},
  ],
  "30 days": [
    {day:"Dec 1",views:1840,visitors:1120},{day:"Dec 5",views:2560,visitors:1520},{day:"Dec 10",views:2320,visitors:1420},
    {day:"Dec 15",views:3420,visitors:2200},{day:"Dec 20",views:3150,visitors:2040},{day:"Dec 25",views:4580,visitors:2900},{day:"Dec 30",views:4065,visitors:2610},
  ],
  "90 days": [
    {day:"Oct 1",views:3300,visitors:2100},{day:"Oct 15",views:4100,visitors:2610},{day:"Nov 1",views:4850,visitors:3000},
    {day:"Nov 15",views:5460,visitors:3320},{day:"Dec 1",views:5920,visitors:3740},{day:"Dec 15",views:7100,visitors:4420},{day:"Dec 30",views:6640,visitors:4200},
  ]
};
export const topPages = [
  {title:"Home",path:"/",views:4820},{title:"Engineering reliable LLM applications",path:"/blog/reliable-llm-applications",views:3180},
  {title:"Product documentation",path:"/docs",views:2410},{title:"Developer training",path:"/training",views:1960},{title:"PostgreSQL query performance",path:"/blog/postgresql-query-performance",views:1450},
];
export const uid = () => globalThis.crypto?.randomUUID?.() || String(Date.now()+Math.random());
export const today = () => new Date().toISOString().slice(0,10);
export const slugify = s => s.toLowerCase().trim().replace(/[^a-z0-9\s-]/g,"").replace(/\s+/g,"-").replace(/-+/g,"-");
export const formatDate = s => s ? new Date(s+"T12:00:00").toLocaleDateString("en-IN",{month:"short",day:"numeric",year:"numeric"}) : "—";
export const sizes = n => n<1024 ? n+" B":n<1048576?(n/1024).toFixed(0)+" KB":(n/1048576).toFixed(1)+" MB";
export const initials = s => s.trim().split(/\s+/).map(x=>x[0]).slice(0,2).join("").toUpperCase();
