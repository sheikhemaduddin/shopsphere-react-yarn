import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Package, ShoppingBag } from "lucide-react";
const STATUS_STYLES = { confirmed:{bg:"#dbeafe",c:"#1d4ed8"}, shipped:{bg:"#e0e7ff",c:"#4338ca"}, delivered:{bg:"#dcfce7",c:"#16a34a"}, processing:{bg:"#fef9c3",c:"#854d0e"} };
export default function Orders() {
  const orders = useSelector(s=>s.orders.list);
  if(!orders.length) return (
    <div style={{maxWidth:600,margin:"80px auto",textAlign:"center",padding:"0 24px"}}>
      <ShoppingBag size={64} style={{color:"#e2e8f0",marginBottom:16}}/>
      <h2 style={{margin:"0 0 8px"}}>No orders yet</h2>
      <p style={{color:"#64748b",marginBottom:24}}>Your order history will appear here once you've made a purchase</p>
      <Link to="/products" style={{background:"#7c3aed",color:"#fff",padding:"12px 28px",borderRadius:12,fontWeight:600,fontSize:15,textDecoration:"none"}}>Start Shopping</Link>
    </div>
  );
  return (
    <div style={{maxWidth:800,margin:"0 auto",padding:"32px 24px"}}>
      <h1 style={{margin:"0 0 24px",fontSize:26,fontWeight:800}}>My Orders</h1>
      <div style={{display:"flex",flexDirection:"column",gap:14}}>
        {orders.map(order=>{
          const st = STATUS_STYLES[order.status] || STATUS_STYLES.confirmed;
          return (
            <div key={order.id} style={{background:"#fff",borderRadius:16,padding:"20px 24px",border:"1px solid #f1f5f9",boxShadow:"0 1px 8px rgba(0,0,0,.04)"}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:14}}>
                <div>
                  <p style={{margin:"0 0 4px",fontWeight:700,fontSize:16,display:"flex",alignItems:"center",gap:8}}><Package size={16} color="#7c3aed"/>{order.id}</p>
                  <p style={{margin:0,fontSize:13,color:"#64748b"}}>{new Date(order.placedAt).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"})}</p>
                </div>
                <span style={{background:st.bg,color:st.c,padding:"6px 14px",borderRadius:20,fontSize:13,fontWeight:600,height:"fit-content"}}>{order.status}</span>
              </div>
              <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:14}}>
                {order.items.map(i=>(
                  <div key={i.id} style={{display:"flex",alignItems:"center",gap:6,background:"#f8fafc",borderRadius:8,padding:"6px 10px",fontSize:13}}>
                    <img src={i.images[0]} alt={i.name} style={{width:24,height:24,borderRadius:4,objectFit:"cover"}}/>
                    <span>{i.qty}x {i.name}</span>
                  </div>
                ))}
              </div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",borderTop:"1px solid #f8fafc",paddingTop:12}}>
                <span style={{color:"#64748b",fontSize:13}}>{order.items.length} item{order.items.length>1?"s":""} &bull; {order.address}</span>
                <span style={{fontWeight:800,fontSize:17,color:"#7c3aed"}}>${order.total?.toFixed(2)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}