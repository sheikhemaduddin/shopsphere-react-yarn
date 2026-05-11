import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { toggleWishlist } from "../../store/slices/wishlistSlice";
import { addToCart } from "../../store/slices/cartSlice";
import { PRODUCTS } from "../../data/products";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
export default function Wishlist() {
  const dispatch = useDispatch();
  const ids = useSelector(s=>s.wishlist.ids);
  const items = PRODUCTS.filter(p=>ids.includes(p.id));
  if(!items.length) return (
    <div style={{maxWidth:600,margin:"80px auto",textAlign:"center",padding:"0 24px"}}>
      <Heart size={64} style={{color:"#fce7f3",marginBottom:16}}/>
      <h2 style={{margin:"0 0 8px"}}>Your wishlist is empty</h2>
      <p style={{color:"#64748b",marginBottom:24}}>Save items you love to buy later</p>
      <Link to="/products" style={{background:"#7c3aed",color:"#fff",padding:"12px 28px",borderRadius:12,fontWeight:600,fontSize:15,textDecoration:"none"}}>Browse Products</Link>
    </div>
  );
  return (
    <div style={{maxWidth:1000,margin:"0 auto",padding:"32px 24px"}}>
      <h1 style={{margin:"0 0 24px",fontSize:26,fontWeight:800}}>Wishlist ({items.length})</h1>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:18}}>
        {items.map(p=>(
          <div key={p.id} style={{background:"#fff",borderRadius:14,overflow:"hidden",border:"1px solid #f1f5f9"}}>
            <Link to={`/products/${p.id}`}><img src={p.images[0]} alt={p.name} style={{width:"100%",height:180,objectFit:"cover"}}/></Link>
            <div style={{padding:"14px 16px"}}>
              <p style={{margin:"0 0 2px",fontSize:11,color:"#94a3b8"}}>{p.brand}</p>
              <Link to={`/products/${p.id}`}><p style={{margin:"0 0 10px",fontSize:14,fontWeight:700,color:"#1a1a1a"}} className="line-clamp-2">{p.name}</p></Link>
              <p style={{margin:"0 0 14px",fontSize:17,fontWeight:800,color:"#7c3aed"}}>${p.price}</p>
              <div style={{display:"flex",gap:8}}>
                <button onClick={()=>{dispatch(addToCart({...p,size:"default"}));toast.success("Added to cart!",{icon:"🛒"});}} style={{flex:1,padding:"9px",background:"#7c3aed",color:"#fff",border:"none",borderRadius:8,fontSize:13,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:6}}><ShoppingCart size={14}/>Add to Cart</button>
                <button onClick={()=>dispatch(toggleWishlist(p.id))} style={{padding:"9px",background:"#fef2f2",border:"none",borderRadius:8,cursor:"pointer",display:"flex",color:"#ef4444"}}><Trash2 size={14}/></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}