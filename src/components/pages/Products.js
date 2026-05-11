import { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../store/slices/cartSlice";
import { toggleWishlist } from "../../store/slices/wishlistSlice";
import { PRODUCTS, CATEGORIES } from "../../data/products";
import { Heart, ShoppingCart, Star, SlidersHorizontal, Search } from "lucide-react";
import toast from "react-hot-toast";

export default function Products() {
  const dispatch = useDispatch();
  const wishlist = useSelector(s=>s.wishlist.ids);
  const [params] = useSearchParams();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(params.get("category") || "All");
  const [sortBy, setSortBy] = useState("featured");
  const [priceMax, setPriceMax] = useState(3000);
  const [minRating, setMinRating] = useState(0);

  const filtered = useMemo(()=>{
    let list=[...PRODUCTS];
    if(search) list=list.filter(p=>p.name.toLowerCase().includes(search.toLowerCase())||p.brand.toLowerCase().includes(search.toLowerCase()));
    if(category!=="All") list=list.filter(p=>p.category===category);
    list=list.filter(p=>p.price<=priceMax&&p.rating>=minRating);
    if(sortBy==="price-asc") list.sort((a,b)=>a.price-b.price);
    else if(sortBy==="price-desc") list.sort((a,b)=>b.price-a.price);
    else if(sortBy==="rating") list.sort((a,b)=>b.rating-a.rating);
    else if(sortBy==="reviews") list.sort((a,b)=>b.reviews-a.reviews);
    return list;
  },[search,category,sortBy,priceMax,minRating]);

  return (
    <div style={{maxWidth:1200,margin:"0 auto",padding:"32px 32px"}}>
      <h1 style={{margin:"0 0 24px",fontSize:28,fontWeight:800}}>All Products</h1>
      <div style={{display:"grid",gridTemplateColumns:"240px 1fr",gap:28}}>
        <aside>
          <div style={{background:"#fff",borderRadius:14,padding:20,border:"1px solid #f1f5f9",position:"sticky",top:84}}>
            <h3 style={{margin:"0 0 16px",fontSize:15,fontWeight:700,display:"flex",alignItems:"center",gap:8}}><SlidersHorizontal size={16}/>Filters</h3>
            <div style={{position:"relative",marginBottom:20}}>
              <Search size={14} style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",color:"#94a3b8"}}/>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search..." style={{width:"100%",padding:"8px 12px 8px 32px",borderRadius:8,border:"1px solid #e2e8f0",fontSize:13,boxSizing:"border-box"}}/>
            </div>
            <p style={{margin:"0 0 8px",fontSize:12,fontWeight:600,color:"#475569",textTransform:"uppercase",letterSpacing:.5}}>Category</p>
            <div style={{display:"flex",flexDirection:"column",gap:4,marginBottom:20}}>
              {CATEGORIES.map(c=>(
                <button key={c} onClick={()=>setCategory(c)} style={{padding:"8px 12px",borderRadius:8,border:"none",background:category===c?"#f5f3ff":"transparent",color:category===c?"#7c3aed":"#475569",fontWeight:category===c?600:400,fontSize:14,textAlign:"left",cursor:"pointer"}}>
                  {c}
                </button>
              ))}
            </div>
            <p style={{margin:"0 0 8px",fontSize:12,fontWeight:600,color:"#475569",textTransform:"uppercase",letterSpacing:.5}}>Max Price: <strong style={{color:"#7c3aed"}}>${priceMax}</strong></p>
            <input type="range" min="50" max="3000" step="50" value={priceMax} onChange={e=>setPriceMax(Number(e.target.value))} style={{width:"100%",accentColor:"#7c3aed",marginBottom:20}}/>
            <p style={{margin:"0 0 8px",fontSize:12,fontWeight:600,color:"#475569",textTransform:"uppercase",letterSpacing:.5}}>Min Rating</p>
            <div style={{display:"flex",gap:4}}>
              {[0,3,4,4.5].map(r=>(
                <button key={r} onClick={()=>setMinRating(r)} style={{padding:"5px 10px",borderRadius:6,border:"1px solid",borderColor:minRating===r?"#7c3aed":"#e2e8f0",background:minRating===r?"#f5f3ff":"#fff",color:minRating===r?"#7c3aed":"#64748b",fontSize:12,cursor:"pointer"}}>
                  {r===0?"All":r+"★+"}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
            <p style={{margin:0,color:"#64748b",fontSize:14}}>{filtered.length} products</p>
            <select value={sortBy} onChange={e=>setSortBy(e.target.value)} style={{padding:"8px 14px",borderRadius:8,border:"1px solid #e2e8f0",fontSize:14,color:"#475569"}}>
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="reviews">Most Reviews</option>
            </select>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:18}}>
            {filtered.map(p=>{
              const disc=Math.round((1-p.price/p.originalPrice)*100);
              const isWished=wishlist.includes(p.id);
              return (
                <div key={p.id} style={{background:"#fff",borderRadius:14,overflow:"hidden",border:"1px solid #f1f5f9",position:"relative",transition:"box-shadow .15s"}}
                  onMouseEnter={e=>e.currentTarget.style.boxShadow="0 4px 20px rgba(0,0,0,.08)"} onMouseLeave={e=>e.currentTarget.style.boxShadow="none"}>
                  <button onClick={()=>dispatch(toggleWishlist(p.id))} style={{position:"absolute",top:8,right:8,background:"rgba(255,255,255,.9)",border:"none",borderRadius:"50%",width:30,height:30,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",zIndex:1}}>
                    <Heart size={14} fill={isWished?"#ef4444":"none"} color={isWished?"#ef4444":"#94a3b8"}/>
                  </button>
                  <Link to={`/products/${p.id}`}><img src={p.images[0]} alt={p.name} style={{width:"100%",height:180,objectFit:"cover"}}/></Link>
                  <div style={{padding:"12px 14px"}}>
                    <p style={{margin:"0 0 2px",fontSize:11,color:"#94a3b8"}}>{p.brand}</p>
                    <Link to={`/products/${p.id}`}><p style={{margin:"0 0 6px",fontSize:14,fontWeight:700,color:"#1a1a1a"}} className="line-clamp-2">{p.name}</p></Link>
                    <div style={{display:"flex",alignItems:"center",gap:3,marginBottom:8}}>
                      <Star size={12} fill="#f59e0b" color="#f59e0b"/>
                      <span style={{fontSize:12,fontWeight:600}}>{p.rating}</span>
                      <span style={{fontSize:12,color:"#94a3b8"}}>({p.reviews.toLocaleString()})</span>
                    </div>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                      <div>
                        <span style={{fontWeight:800,fontSize:16,color:"#7c3aed"}}>${p.price}</span>
                        {disc>0&&<span style={{fontSize:11,background:"#fef2f2",color:"#ef4444",padding:"1px 5px",borderRadius:4,marginLeft:6,fontWeight:600}}>{disc}%off</span>}
                      </div>
                      <button onClick={()=>{dispatch(addToCart({...p,size:p.sizes?p.sizes[0]:"default"}));toast.success("Added!",{icon:"🛒"});}}
                        style={{padding:"7px",background:"#7c3aed",color:"#fff",border:"none",borderRadius:8,cursor:"pointer",display:"flex"}}><ShoppingCart size={14}/></button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}