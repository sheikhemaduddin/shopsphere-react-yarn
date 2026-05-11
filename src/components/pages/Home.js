import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../store/slices/cartSlice";
import { toggleWishlist } from "../../store/slices/wishlistSlice";
import { PRODUCTS } from "../../data/products";
import { Star, Heart, ShoppingCart, ArrowRight, Zap, Shield, Truck, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";

const HERO_CATEGORIES = [
  { label:"Electronics", icon:"💻", color:"#ede9fe", border:"#7c3aed", img:"https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&q=80" },
  { label:"Clothing", icon:"👕", color:"#fef3c7", border:"#d97706", img:"https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=300&q=80" },
  { label:"Footwear", icon:"👟", color:"#fce7f3", border:"#db2777", img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&q=80" },
  { label:"Home", icon:"🏡", color:"#dcfce7", border:"#16a34a", img:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&q=80" },
];
const FEATURES = [
  {icon:<Truck size={22}/>,title:"Free Shipping",desc:"On all orders over $75"},
  {icon:<Shield size={22}/>,title:"Secure Payments",desc:"256-bit SSL encryption"},
  {icon:<RefreshCw size={22}/>,title:"Easy Returns",desc:"30-day hassle-free returns"},
  {icon:<Zap size={22}/>,title:"Fast Delivery",desc:"2-day delivery available"},
];

export default function Home() {
  const dispatch = useDispatch();
  const wishlist = useSelector(s=>s.wishlist.ids);
  const featured = PRODUCTS.slice(0,4);

  return (
    <div>
      <div style={{background:"linear-gradient(135deg,#1a1a2e 0%,#7c3aed 50%,#a855f7 100%)",padding:"72px 32px",textAlign:"center",color:"#fff",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:"-50%",left:"-10%",width:"120%",height:"200%",background:"radial-gradient(circle,rgba(255,255,255,.05) 0%,transparent 70%)"}}/>
        <span style={{background:"rgba(255,255,255,.15)",padding:"6px 16px",borderRadius:20,fontSize:13,fontWeight:600,backdropFilter:"blur(4px)"}}>✨ New Season Collection</span>
        <h1 style={{margin:"20px 0 12px",fontSize:52,fontWeight:800,lineHeight:1.1,letterSpacing:-2}}>Discover<br/><span style={{background:"linear-gradient(90deg,#a78bfa,#ec4899)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Premium</span> Products</h1>
        <p style={{margin:"0 auto 32px",fontSize:18,opacity:.85,maxWidth:480}}>Curated selection of the world's finest brands, delivered to your door.</p>
        <div style={{display:"flex",gap:14,justifyContent:"center"}}>
          <Link to="/products" style={{padding:"14px 32px",background:"#fff",color:"#7c3aed",borderRadius:12,fontWeight:700,fontSize:16}}>Shop Now</Link>
          <Link to="/products?sale=true" style={{padding:"14px 32px",background:"rgba(255,255,255,.15)",color:"#fff",borderRadius:12,fontWeight:600,fontSize:16,border:"1px solid rgba(255,255,255,.3)"}}>View Sale</Link>
        </div>
      </div>

      <div style={{maxWidth:1200,margin:"0 auto",padding:"48px 32px 0"}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:48}}>
          {HERO_CATEGORIES.map(c=>(
            <Link key={c.label} to={`/products?category=${c.label}`} style={{borderRadius:16,overflow:"hidden",background:c.color,border:`2px solid ${c.border}20`,padding:"24px 20px",textAlign:"center",transition:"transform .15s",textDecoration:"none"}}
              onMouseEnter={e=>e.currentTarget.style.transform="translateY(-4px)"} onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}>
              <div style={{fontSize:36,marginBottom:8}}>{c.icon}</div>
              <p style={{margin:0,fontWeight:700,fontSize:15,color:"#1a1a1a"}}>{c.label}</p>
            </Link>
          ))}
        </div>

        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
          <h2 style={{margin:0,fontSize:24,fontWeight:800}}>Featured Products</h2>
          <Link to="/products" style={{display:"flex",alignItems:"center",gap:6,color:"#7c3aed",fontWeight:600,fontSize:14}}>View all <ArrowRight size={16}/></Link>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:20,marginBottom:56}}>
          {featured.map(p=>{
            const isWished = wishlist.includes(p.id);
            const disc = Math.round((1-p.price/p.originalPrice)*100);
            return (
              <div key={p.id} style={{background:"#fff",borderRadius:16,overflow:"hidden",border:"1px solid #f1f5f9",transition:"box-shadow .15s",position:"relative"}}
                onMouseEnter={e=>e.currentTarget.style.boxShadow="0 8px 32px rgba(0,0,0,.1)"} onMouseLeave={e=>e.currentTarget.style.boxShadow="none"}>
                <button onClick={()=>dispatch(toggleWishlist(p.id))} style={{position:"absolute",top:10,right:10,background:"rgba(255,255,255,.9)",border:"none",borderRadius:"50%",width:34,height:34,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",zIndex:1}}>
                  <Heart size={16} fill={isWished?"#ef4444":"none"} color={isWished?"#ef4444":"#94a3b8"}/>
                </button>
                {p.badge && <span style={{position:"absolute",top:10,left:10,background:"#7c3aed",color:"#fff",fontSize:10,fontWeight:700,padding:"3px 8px",borderRadius:4,zIndex:1}}>{p.badge}</span>}
                <Link to={`/products/${p.id}`}>
                  <div style={{height:200,background:"#fafafa",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden"}}>
                    <img src={p.images[0]} alt={p.name} style={{width:"100%",height:"100%",objectFit:"cover",transition:"transform .3s"}}
                      onMouseEnter={e=>e.currentTarget.style.transform="scale(1.05)"} onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}/>
                  </div>
                </Link>
                <div style={{padding:"14px 16px"}}>
                  <p style={{margin:"0 0 2px",fontSize:11,color:"#94a3b8",fontWeight:500}}>{p.brand}</p>
                  <Link to={`/products/${p.id}`}><h3 style={{margin:"0 0 8px",fontSize:14,fontWeight:700,color:"#1a1a1a"}} className="line-clamp-2">{p.name}</h3></Link>
                  <div style={{display:"flex",alignItems:"center",gap:4,marginBottom:10}}>
                    <span style={{display:"flex",gap:2}}>{[1,2,3,4,5].map(s=><span key={s} style={{color:s<=Math.round(p.rating)?"#f59e0b":"#e2e8f0",fontSize:12}}>★</span>)}</span>
                    <span style={{fontSize:12,color:"#94a3b8"}}>({p.reviews.toLocaleString()})</span>
                  </div>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <div>
                      <span style={{fontWeight:800,fontSize:16,color:"#7c3aed"}}>${p.price}</span>
                      <span style={{fontSize:12,color:"#94a3b8",textDecoration:"line-through",marginLeft:6}}>${p.originalPrice}</span>
                      <span style={{fontSize:11,background:"#fef2f2",color:"#ef4444",padding:"1px 6px",borderRadius:4,marginLeft:6,fontWeight:600}}>{disc}% off</span>
                    </div>
                    <button onClick={()=>{dispatch(addToCart({...p,size:"default"}));toast.success("Added to cart",{icon:"🛒"});}}
                      style={{padding:"8px",background:"#7c3aed",color:"#fff",border:"none",borderRadius:8,cursor:"pointer",display:"flex",alignItems:"center"}}>
                      <ShoppingCart size={15}/>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:48,padding:"28px 32px",background:"#fff",borderRadius:16,border:"1px solid #f1f5f9"}}>
          {FEATURES.map(f=>(
            <div key={f.title} style={{display:"flex",alignItems:"flex-start",gap:12}}>
              <div style={{color:"#7c3aed",flexShrink:0,marginTop:2}}>{f.icon}</div>
              <div><p style={{margin:"0 0 2px",fontWeight:700,fontSize:14}}>{f.title}</p><p style={{margin:0,fontSize:13,color:"#64748b"}}>{f.desc}</p></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}