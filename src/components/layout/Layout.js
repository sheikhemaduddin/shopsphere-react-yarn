import { Outlet, NavLink, Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCartCount } from "../../store/slices/cartSlice";
import { ShoppingCart, Heart, BarChart3, Search, Package, User } from "lucide-react";
export default function Layout() {
  const cartCount = useSelector(selectCartCount);
  const wishlistCount = useSelector(s=>s.wishlist.ids.length);
  const navigate = useNavigate();
  return (
    <div style={{minHeight:"100vh",background:"#fafafa"}}>
      <div style={{background:"#7c3aed",color:"#fff",textAlign:"center",padding:"6px",fontSize:13,fontWeight:500}}>
        🎉 Free shipping on orders over $75 &bull; Use code <strong>SPHERE25</strong> for 25% off
      </div>
      <header style={{background:"#fff",borderBottom:"1px solid #f1f5f9",padding:"0 32px",height:68,display:"flex",alignItems:"center",gap:20,position:"sticky",top:0,zIndex:100,boxShadow:"0 1px 8px rgba(0,0,0,.05)"}}>
        <Link to="/" style={{fontWeight:800,fontSize:22,color:"#1a1a1a",letterSpacing:-1}}>Shop<span style={{color:"#7c3aed"}}>Sphere</span></Link>
        <nav style={{display:"flex",gap:2,flex:1,justifyContent:"center"}}>
          {[{to:"/",l:"Home",e:true},{to:"/products",l:"Shop"},{to:"/orders",l:"Orders"},{to:"/admin",l:"Admin"}].map(n=>(
            <NavLink key={n.to} to={n.to} end={n.e}
              style={({isActive})=>({padding:"8px 16px",borderRadius:8,fontSize:14,fontWeight:500,color:isActive?"#7c3aed":"#475569",background:isActive?"#f5f3ff":"transparent",textDecoration:"none"})}>
              {n.l}
            </NavLink>
          ))}
        </nav>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div style={{position:"relative"}}>
            <Link to="/wishlist" style={{display:"flex",padding:8,borderRadius:8,color:"#475569",background:"transparent",border:"none",position:"relative"}}>
              <Heart size={20}/>
              {wishlistCount>0&&<span style={{position:"absolute",top:2,right:2,background:"#ef4444",color:"#fff",fontSize:9,fontWeight:700,width:14,height:14,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center"}}>{wishlistCount}</span>}
            </Link>
          </div>
          <div style={{position:"relative"}}>
            <Link to="/cart" style={{display:"flex",alignItems:"center",gap:6,padding:"8px 14px",borderRadius:8,background:"#7c3aed",color:"#fff",fontWeight:600,fontSize:14}}>
              <ShoppingCart size={18}/>
              {cartCount>0?`Cart (${cartCount})`:"Cart"}
            </Link>
          </div>
        </div>
      </header>
      <main><Outlet/></main>
      <footer style={{background:"#1a1a2e",color:"#94a3b8",padding:"40px 32px 24px",marginTop:48}}>
        <div style={{maxWidth:1200,margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:32,marginBottom:32}}>
          <div><h3 style={{color:"#fff",margin:"0 0 12px",fontSize:16}}>Shop<span style={{color:"#7c3aed"}}>Sphere</span></h3><p style={{margin:0,fontSize:13,lineHeight:1.7}}>Your premium destination for the best products worldwide.</p></div>
          {[["Shop",["New Arrivals","Best Sellers","Sale","Brands"]],["Support",["Help Center","Returns","Track Order","Contact"]],["Company",["About","Careers","Press","Blog"]]].map(([h,items])=>(
            <div key={h}><h4 style={{color:"#e2e8f0",margin:"0 0 10px",fontSize:13,fontWeight:600,textTransform:"uppercase",letterSpacing:.5}}>{h}</h4>{items.map(i=><p key={i} style={{margin:"0 0 6px",fontSize:13,cursor:"pointer"}}>{i}</p>)}</div>
          ))}
        </div>
        <div style={{borderTop:"1px solid #334155",paddingTop:20,textAlign:"center",fontSize:12}}>© {new Date().getFullYear()} ShopSphere Inc. All rights reserved.</div>
      </footer>
    </div>
  );
}