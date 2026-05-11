import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { removeFromCart, updateQty, clearCart, selectCartTotal } from "../../store/slices/cartSlice";
import { Trash2, ShoppingBag, ArrowRight, Plus, Minus } from "lucide-react";
export default function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items } = useSelector(s=>s.cart);
  const total = useSelector(selectCartTotal);
  const shipping = total >= 75 ? 0 : 9.99;
  const tax = total * 0.08;
  if(!items.length) return (
    <div style={{maxWidth:600,margin:"80px auto",textAlign:"center",padding:"0 24px"}}>
      <ShoppingBag size={64} style={{color:"#e2e8f0",marginBottom:16}}/>
      <h2 style={{margin:"0 0 8px"}}>Your cart is empty</h2>
      <p style={{color:"#64748b",marginBottom:24}}>Start shopping to add items</p>
      <Link to="/products" style={{background:"#7c3aed",color:"#fff",padding:"12px 28px",borderRadius:12,fontWeight:600,fontSize:15}}>Browse Products</Link>
    </div>
  );
  return (
    <div style={{maxWidth:1100,margin:"0 auto",padding:"32px 32px"}}>
      <h1 style={{margin:"0 0 28px",fontSize:26,fontWeight:800}}>Shopping Cart ({items.length})</h1>
      <div style={{display:"grid",gridTemplateColumns:"1fr 340px",gap:28}}>
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          {items.map(item=>(
            <div key={`${item.id}-${item.size}`} style={{background:"#fff",borderRadius:14,padding:"16px 20px",display:"flex",gap:14,border:"1px solid #f1f5f9",alignItems:"center"}}>
              <img src={item.images[0]} alt={item.name} style={{width:80,height:80,borderRadius:10,objectFit:"cover",flexShrink:0}}/>
              <div style={{flex:1}}>
                <p style={{margin:"0 0 2px",fontSize:11,color:"#94a3b8"}}>{item.brand}</p>
                <p style={{margin:"0 0 4px",fontWeight:700,fontSize:15}}>{item.name}</p>
                {item.size!=="default"&&<p style={{margin:"0 0 8px",fontSize:12,color:"#64748b"}}>Size: {item.size}</p>}
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <button onClick={()=>{if(item.qty>1)dispatch(updateQty({id:item.id,size:item.size,qty:item.qty-1}));else dispatch(removeFromCart({id:item.id,size:item.size}));}} style={{width:26,height:26,borderRadius:"50%",border:"1.5px solid #e2e8f0",background:"#fff",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}><Minus size={12}/></button>
                  <span style={{fontWeight:700,fontSize:15,minWidth:20,textAlign:"center"}}>{item.qty}</span>
                  <button onClick={()=>dispatch(updateQty({id:item.id,size:item.size,qty:item.qty+1}))} style={{width:26,height:26,borderRadius:"50%",border:"none",background:"#7c3aed",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}><Plus size={12}/></button>
                </div>
              </div>
              <div style={{textAlign:"right"}}>
                <p style={{margin:"0 0 10px",fontWeight:800,fontSize:17,color:"#7c3aed"}}>${(item.price*item.qty).toFixed(2)}</p>
                <button onClick={()=>dispatch(removeFromCart({id:item.id,size:item.size}))} style={{background:"none",border:"none",color:"#ef4444",cursor:"pointer",display:"flex",alignItems:"center",gap:4,fontSize:13}}><Trash2 size={13}/>Remove</button>
              </div>
            </div>
          ))}
        </div>
        <div style={{background:"#fff",borderRadius:16,padding:24,border:"1px solid #f1f5f9",height:"fit-content",position:"sticky",top:84}}>
          <h3 style={{margin:"0 0 20px",fontSize:17,fontWeight:700}}>Order Summary</h3>
          {[["Subtotal",`$${total.toFixed(2)}`],["Shipping",shipping===0?"Free":`$${shipping.toFixed(2)}`],["Tax (8%)",`$${tax.toFixed(2)}`]].map(([l,v])=>(
            <div key={l} style={{display:"flex",justifyContent:"space-between",marginBottom:10,fontSize:14,color:"#475569"}}><span>{l}</span><span style={{fontWeight:500,color:v==="Free"?"#10b981":"inherit"}}>{v}</span></div>
          ))}
          {shipping>0&&<div style={{background:"#f5f3ff",borderRadius:8,padding:"8px 12px",fontSize:12,color:"#7c3aed",marginBottom:14}}>Add ${(75-total).toFixed(2)} more for free shipping!</div>}
          <div style={{borderTop:"2px solid #f1f5f9",paddingTop:12,display:"flex",justifyContent:"space-between",fontWeight:800,fontSize:18,marginBottom:20}}>
            <span>Total</span><span style={{color:"#7c3aed"}}>${(total+shipping+tax).toFixed(2)}</span>
          </div>
          <button onClick={()=>navigate("/checkout")} style={{width:"100%",padding:"14px",background:"#7c3aed",color:"#fff",border:"none",borderRadius:12,fontSize:15,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
            Checkout <ArrowRight size={18}/>
          </button>
          <button onClick={()=>dispatch(clearCart())} style={{width:"100%",marginTop:10,padding:"10px",background:"none",border:"1px solid #e2e8f0",borderRadius:10,fontSize:13,color:"#64748b",cursor:"pointer"}}>Clear Cart</button>
        </div>
      </div>
    </div>
  );
}