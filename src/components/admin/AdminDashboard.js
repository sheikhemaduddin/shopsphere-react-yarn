import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { PRODUCTS, MONTHLY_SALES, MONTHS } from "../../data/products";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend, Filler } from "chart.js";
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend, Filler);
import { Package, ShoppingCart, Users, DollarSign, TrendingUp, ArrowUpRight } from "lucide-react";

const RECENT_ORDERS = [
  {id:"SS-1001",customer:"Alice Johnson",product:"MacBook Pro 16\u2033",amount:2499,status:"delivered",date:"2024-01-15"},
  {id:"SS-1002",customer:"Bob Smith",product:"AirPods Pro Max",amount:549,status:"shipped",date:"2024-01-16"},
  {id:"SS-1003",customer:"Carol White",product:"Nike Air Max 270",amount:150,status:"processing",date:"2024-01-17"},
  {id:"SS-1004",customer:"David Lee",product:"Dyson V15 Detect",amount:749,status:"confirmed",date:"2024-01-17"},
  {id:"SS-1005",customer:"Eve Martin",product:"Sony WH-1000XM5",amount:349,status:"delivered",date:"2024-01-18"},
];
const STATUS_COLORS = {delivered:{bg:"#dcfce7",c:"#16a34a"},shipped:{bg:"#e0e7ff",c:"#4338ca"},processing:{bg:"#fef9c3",c:"#854d0e"},confirmed:{bg:"#dbeafe",c:"#1d4ed8"}};

export default function AdminDashboard() {
  const orders = useSelector(s=>s.orders.list);
  const [liveRevenue, setLiveRevenue] = useState(MONTHLY_SALES[MONTHLY_SALES.length-1]);
  const [liveSales, setLiveSales] = useState([...MONTHLY_SALES]);
  const totalRevenue = MONTHLY_SALES.reduce((a,v)=>a+v,0);

  useEffect(()=>{
    const t = setInterval(()=>{
      setLiveRevenue(v=>v+Math.floor(Math.random()*180));
      setLiveSales(v=>[...v.slice(0,-1),v[v.length-1]+Math.floor(Math.random()*200)]);
    }, 3000);
    return ()=>clearInterval(t);
  },[]);

  const lineData = { labels:MONTHS, datasets:[{label:"Revenue",data:liveSales,fill:true,borderColor:"#7c3aed",backgroundColor:"rgba(124,58,237,.08)",tension:.4,pointBackgroundColor:"#7c3aed",pointRadius:4}] };
  const barData = { labels:MONTHS.slice(0,6), datasets:[{label:"Orders",data:[120,186,145,210,167,234],backgroundColor:"#7c3aed",borderRadius:6}] };
  const catData = { labels:["Electronics","Clothing","Footwear","Home"], datasets:[{data:[45,25,20,10],backgroundColor:["#7c3aed","#ec4899","#f59e0b","#10b981"],borderWidth:0}] };
  const opts = { responsive:true, plugins:{legend:{display:false}}, scales:{x:{grid:{display:false}},y:{grid:{color:"#f1f5f9"}}} };
  const catOpts = { plugins:{legend:{position:"bottom",labels:{font:{size:11},padding:8}}} };

  const stats = [
    {label:"Total Revenue",value:`$${(totalRevenue+liveRevenue).toLocaleString()}`,change:"+12.5%",icon:<DollarSign size={20}/>,color:"#7c3aed"},
    {label:"Total Orders",value:(orders.length+1063).toLocaleString(),change:"+8.2%",icon:<ShoppingCart size={20}/>,color:"#10b981"},
    {label:"Products",value:PRODUCTS.length,change:"+3",icon:<Package size={20}/>,color:"#f59e0b"},
    {label:"Customers",value:"8,241",change:"+5.1%",icon:<Users size={20}/>,color:"#06b6d4"},
  ];

  return (
    <div style={{maxWidth:1200,margin:"0 auto",padding:"32px 32px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:28}}>
        <div>
          <h1 style={{margin:"0 0 4px",fontSize:26,fontWeight:800}}>Admin Dashboard</h1>
          <p style={{margin:0,color:"#64748b",fontSize:14}}>Real-time store analytics &bull; updates every 3s</p>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8,background:"#dcfce7",color:"#16a34a",padding:"8px 14px",borderRadius:20,fontSize:13,fontWeight:600}}>
          <div style={{width:8,height:8,background:"#16a34a",borderRadius:"50%",animation:"pulse 1.5s infinite"}}/>
          Live
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:24}}>
        {stats.map(s=>(
          <div key={s.label} style={{background:"#fff",borderRadius:14,padding:"20px",border:"1px solid #f1f5f9"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
              <div>
                <p style={{margin:"0 0 4px",fontSize:13,color:"#64748b"}}>{s.label}</p>
                <p style={{margin:"0 0 6px",fontSize:24,fontWeight:800,color:"#1a1a1a"}}>{s.value}</p>
                <span style={{fontSize:12,color:"#10b981",fontWeight:600,display:"flex",alignItems:"center",gap:3}}><ArrowUpRight size={12}/>{s.change}</span>
              </div>
              <div style={{width:44,height:44,borderRadius:12,background:s.color+"15",display:"flex",alignItems:"center",justifyContent:"center",color:s.color}}>{s.icon}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:20,marginBottom:20}}>
        <div style={{background:"#fff",borderRadius:16,padding:"20px 24px",border:"1px solid #f1f5f9"}}>
          <h3 style={{margin:"0 0 16px",fontSize:16,fontWeight:700}}>Revenue (live)</h3>
          <Line data={lineData} options={opts}/>
        </div>
        <div style={{background:"#fff",borderRadius:16,padding:"20px 24px",border:"1px solid #f1f5f9"}}>
          <h3 style={{margin:"0 0 16px",fontSize:16,fontWeight:700}}>Sales by Category</h3>
          <Doughnut data={catData} options={catOpts}/>
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
        <div style={{background:"#fff",borderRadius:16,padding:"20px 24px",border:"1px solid #f1f5f9"}}>
          <h3 style={{margin:"0 0 16px",fontSize:16,fontWeight:700}}>Monthly Orders</h3>
          <Bar data={barData} options={opts}/>
        </div>
        <div style={{background:"#fff",borderRadius:16,padding:"20px 24px",border:"1px solid #f1f5f9"}}>
          <h3 style={{margin:"0 0 16px",fontSize:16,fontWeight:700}}>Recent Orders</h3>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {RECENT_ORDERS.map(o=>{
              const st=STATUS_COLORS[o.status];
              return (
                <div key={o.id} style={{display:"flex",alignItems:"center",gap:10,fontSize:13,padding:"8px 0",borderBottom:"1px solid #f8fafc"}}>
                  <div style={{flex:1}}>
                    <p style={{margin:"0 0 2px",fontWeight:600}}>{o.customer}</p>
                    <p style={{margin:0,color:"#94a3b8",fontSize:11}}>{o.product}</p>
                  </div>
                  <span style={{background:st.bg,color:st.c,padding:"3px 8px",borderRadius:12,fontSize:11,fontWeight:600}}>{o.status}</span>
                  <span style={{fontWeight:700,color:"#7c3aed",minWidth:56,textAlign:"right"}}>${o.amount}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}