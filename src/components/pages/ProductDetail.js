import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../store/slices/cartSlice";
import { toggleWishlist } from "../../store/slices/wishlistSlice";
import { PRODUCTS } from "../../data/products";
import { Star, Heart, ShoppingCart, Truck, Shield, ArrowLeft, Check } from "lucide-react";
import toast from "react-hot-toast";

export default function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const wishlist = useSelector(s=>s.wishlist.ids);
  const product = PRODUCTS.find(p=>p.id===id);
  const [activeImg, setActiveImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(0);
  const [added, setAdded] = useState(false);

  if(!product) return <div style={{padding:40,textAlign:"center"}}>Product not found. <Link to="/products">Back</Link></div>;
  const isWished = wishlist.includes(id);
  const disc = Math.round((1-product.price/product.originalPrice)*100);

  const handleAdd = () => {
    dispatch(addToCart({...product,size:selectedSize||"default",color:product.colors?.[selectedColor]}));
    toast.success("Added to cart!", {icon:"🛒"});
    setAdded(true);
    setTimeout(()=>setAdded(false), 2000);
  };

  const related = PRODUCTS.filter(p=>p.category===product.category&&p.id!==id).slice(0,3);

  return (
    <div style={{maxWidth:1200,margin:"0 auto",padding:"32px 32px"}}>
      <button onClick={()=>navigate(-1)} style={{display:"flex",alignItems:"center",gap:6,background:"none",border:"none",color:"#64748b",fontSize:14,marginBottom:24,padding:0,cursor:"pointer"}}>
        <ArrowLeft size={16}/> Back
      </button>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:48,marginBottom:48}}>
        <div>
          <div style={{borderRadius:16,overflow:"hidden",background:"#fafafa",marginBottom:12,height:420,display:"flex",alignItems:"center",justifyContent:"center"}}>
            <img src={product.images[activeImg]} alt={product.name} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
          </div>
          {product.images.length>1&&(
            <div style={{display:"flex",gap:10}}>
              {product.images.map((img,i)=>(
                <button key={i} onClick={()=>setActiveImg(i)} style={{width:72,height:72,borderRadius:10,overflow:"hidden",padding:0,border:`2px solid ${activeImg===i?"#7c3aed":"#e2e8f0"}`,cursor:"pointer",background:"none"}}>
                  <img src={img} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p style={{margin:"0 0 4px",fontSize:13,color:"#94a3b8",fontWeight:500}}>{product.brand}</p>
          <h1 style={{margin:"0 0 16px",fontSize:26,fontWeight:800,lineHeight:1.2}}>{product.name}</h1>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:16}}>
            <div style={{display:"flex",gap:2}}>{[1,2,3,4,5].map(s=><Star key={s} size={16} fill={s<=Math.round(product.rating)?"#f59e0b":"#e2e8f0"} color={s<=Math.round(product.rating)?"#f59e0b":"#e2e8f0"}/>)}</div>
            <span style={{fontWeight:700}}>{product.rating}</span>
            <span style={{color:"#94a3b8",fontSize:13}}>({product.reviews.toLocaleString()} reviews)</span>
          </div>
          <div style={{display:"flex",alignItems:"baseline",gap:12,marginBottom:16}}>
            <span style={{fontSize:32,fontWeight:800,color:"#7c3aed"}}>${product.price}</span>
            <span style={{fontSize:18,color:"#94a3b8",textDecoration:"line-through"}}>${product.originalPrice}</span>
            <span style={{background:"#fef2f2",color:"#ef4444",fontSize:13,fontWeight:700,padding:"4px 10px",borderRadius:6}}>{disc}% off</span>
          </div>
          <p style={{margin:"0 0 24px",fontSize:15,color:"#475569",lineHeight:1.7}}>{product.description}</p>

          {product.colors && (
            <div style={{marginBottom:20}}>
              <p style={{margin:"0 0 8px",fontWeight:600,fontSize:14}}>Color: <span style={{color:"#7c3aed"}}>{product.colors[selectedColor]}</span></p>
              <div style={{display:"flex",gap:8}}>
                {product.colors.map((c,i)=>(
                  <button key={c} onClick={()=>setSelectedColor(i)} style={{padding:"6px 14px",borderRadius:8,border:`2px solid ${selectedColor===i?"#7c3aed":"#e2e8f0"}`,background:selectedColor===i?"#f5f3ff":"#fff",fontSize:13,cursor:"pointer",color:selectedColor===i?"#7c3aed":"#475569",fontWeight:selectedColor===i?600:400}}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.sizes && (
            <div style={{marginBottom:24}}>
              <p style={{margin:"0 0 8px",fontWeight:600,fontSize:14}}>Size {selectedSize&&`— ${selectedSize}`}</p>
              <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                {product.sizes.map(s=>(
                  <button key={s} onClick={()=>setSelectedSize(s)} style={{padding:"8px 14px",borderRadius:8,border:`2px solid ${selectedSize===s?"#7c3aed":"#e2e8f0"}`,background:selectedSize===s?"#f5f3ff":"#fff",fontSize:13,cursor:"pointer",color:selectedSize===s?"#7c3aed":"#475569",fontWeight:selectedSize===s?600:400}}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div style={{display:"flex",gap:12,marginBottom:24}}>
            <button onClick={handleAdd} style={{flex:1,padding:"14px",background:added?"#10b981":"#7c3aed",color:"#fff",border:"none",borderRadius:12,fontSize:15,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8,transition:"background .2s"}}>
              {added?<><Check size={18}/>Added!</>:<><ShoppingCart size={18}/>Add to Cart</>}
            </button>
            <button onClick={()=>dispatch(toggleWishlist(id))} style={{padding:"14px 18px",borderRadius:12,border:`2px solid ${isWished?"#ef4444":"#e2e8f0"}`,background:isWished?"#fef2f2":"#fff",cursor:"pointer",display:"flex",alignItems:"center"}}>
              <Heart size={20} fill={isWished?"#ef4444":"none"} color={isWished?"#ef4444":"#94a3b8"}/>
            </button>
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            {[{icon:<Truck size={16}/>,t:"Free shipping",s:"Orders over $75"},{icon:<Shield size={16}/>,t:"Secure checkout",s:"256-bit SSL"},{icon:"🔄",t:"30-day returns",s:"Hassle-free"},{icon:"📦",t:"In stock",s:`${product.stock} units left`}].map((f,i)=>(
              <div key={i} style={{display:"flex",gap:10,alignItems:"center",padding:"10px 14px",background:"#fafafa",borderRadius:10,border:"1px solid #f1f5f9"}}>
                <span style={{color:"#7c3aed",flexShrink:0}}>{f.icon}</span>
                <div><p style={{margin:0,fontSize:12,fontWeight:600}}>{f.t}</p><p style={{margin:0,fontSize:11,color:"#94a3b8"}}>{f.s}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {related.length>0&&(
        <div>
          <h2 style={{margin:"0 0 20px",fontSize:20,fontWeight:800}}>You May Also Like</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:20}}>
            {related.map(p=>(
              <Link key={p.id} to={`/products/${p.id}`} style={{textDecoration:"none",color:"inherit",background:"#fff",borderRadius:14,overflow:"hidden",border:"1px solid #f1f5f9",display:"block",transition:"box-shadow .15s"}}
                onMouseEnter={e=>e.currentTarget.style.boxShadow="0 4px 20px rgba(0,0,0,.08)"} onMouseLeave={e=>e.currentTarget.style.boxShadow="none"}>
                <img src={p.images[0]} alt={p.name} style={{width:"100%",height:160,objectFit:"cover"}}/>
                <div style={{padding:"12px 14px"}}>
                  <p style={{margin:"0 0 4px",fontSize:11,color:"#94a3b8"}}>{p.brand}</p>
                  <p style={{margin:"0 0 8px",fontSize:14,fontWeight:700}} className="line-clamp-2">{p.name}</p>
                  <p style={{margin:0,fontSize:16,fontWeight:700,color:"#7c3aed"}}>${p.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}