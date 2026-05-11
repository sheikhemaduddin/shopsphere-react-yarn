import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearCart, selectCartTotal } from "../../store/slices/cartSlice";
import { placeOrder } from "../../store/slices/orderSlice";
import { Check, CreditCard } from "lucide-react";
import toast from "react-hot-toast";
export default function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items } = useSelector(s=>s.cart);
  const total = useSelector(selectCartTotal);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name:"Alex Thompson", email:"alex@example.com", address:"123 Main St", city:"New York", zip:"10001", card:"4242 4242 4242 4242", expiry:"12/26", cvv:"" });
  const [loading, setLoading] = useState(false);
  const shipping = total >= 75 ? 0 : 9.99;
  const tax = total * 0.08;
  const finalTotal = total + shipping + tax;
  const handleField = e => setForm(f=>({...f,[e.target.name]:e.target.value}));
  if(!items.length) { navigate("/products"); return null; }
  const placeIt = async () => {
    setLoading(true);
    await new Promise(r=>setTimeout(r,1500));
    dispatch(placeOrder({ items:[...items], total:finalTotal, address:`${form.address}, ${form.city}` }));
    dispatch(clearCart());
    setLoading(false);
    toast.success("Order placed successfully!", {icon:"🎉"});
    navigate("/orders");
  };
  const fields = (step===1)
    ? [["name","Full Name","text"],["email","Email","email"],["address","Street Address","text"],["city","City","text"],["zip","ZIP Code","text"]]
    : [["card","Card Number","text"],["expiry","Expiry (MM/YY)","text"],["cvv","CVV","password"]];
  return (
    <div style={{maxWidth:700,margin:"0 auto",padding:"32px 24px"}}>
      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:28}}>
        {["Shipping","Payment","Review"].map((s,i)=>(
          <div key={s} style={{display:"flex",alignItems:"center",gap:8}}>
            <div style={{width:28,height:28,borderRadius:"50%",background:step>i+1?"#7c3aed":step===i+1?"#7c3aed":"#e2e8f0",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700}}>
              {step>i+1?<Check size={14}/>:i+1}
            </div>
            <span style={{fontSize:14,fontWeight:step===i+1?600:400,color:step===i+1?"#7c3aed":"#94a3b8"}}>{s}</span>
            {i<2&&<div style={{width:40,height:2,background:step>i+1?"#7c3aed":"#e2e8f0"}}/>}
          </div>
        ))}
      </div>
      {step<3?(
        <div style={{background:"#fff",borderRadius:16,padding:24,boxShadow:"0 2px 12px rgba(0,0,0,.06)"}}>
          <h3 style={{margin:"0 0 20px",fontSize:17,fontWeight:700}}>{step===1?"Shipping Details":"Payment Details"}</h3>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
            {fields.map(([name,label,type])=>(
              <div key={name} style={{gridColumn:name==="address"||name==="card"?"1/-1":"auto"}}>
                <label style={{display:"block",fontSize:13,fontWeight:500,marginBottom:6,color:"#374151"}}>{label}</label>
                <input name={name} type={type} value={form[name]} onChange={handleField} style={{width:"100%",padding:"10px 12px",borderRadius:8,border:"1px solid #e2e8f0",fontSize:14,boxSizing:"border-box"}}/>
              </div>
            ))}
          </div>
          <button onClick={()=>setStep(s=>s+1)} style={{width:"100%",marginTop:24,padding:"13px",background:"#7c3aed",color:"#fff",border:"none",borderRadius:12,fontSize:15,fontWeight:700,cursor:"pointer"}}>
            {step===1?"Continue to Payment":"Review Order"}
          </button>
        </div>
      ):(
        <div style={{background:"#fff",borderRadius:16,padding:24,boxShadow:"0 2px 12px rgba(0,0,0,.06)"}}>
          <h3 style={{margin:"0 0 16px",fontSize:17,fontWeight:700}}>Order Review</h3>
          {items.map(i=><div key={i.id} style={{display:"flex",justifyContent:"space-between",fontSize:14,marginBottom:8,color:"#475569"}}><span>{i.qty}x {i.name}</span><span>${(i.price*i.qty).toFixed(2)}</span></div>)}
          <div style={{borderTop:"1px solid #f1f5f9",marginTop:12,paddingTop:12}}>
            {[["Subtotal",`$${total.toFixed(2)}`],["Shipping",shipping===0?"Free":`$${shipping.toFixed(2)}`],["Tax",`$${tax.toFixed(2)}`]].map(([l,v])=>(
              <div key={l} style={{display:"flex",justifyContent:"space-between",fontSize:13,color:"#64748b",marginBottom:6}}><span>{l}</span><span>{v}</span></div>
            ))}
            <div style={{display:"flex",justifyContent:"space-between",fontWeight:800,fontSize:18,marginTop:8}}><span>Total</span><span style={{color:"#7c3aed"}}>${finalTotal.toFixed(2)}</span></div>
          </div>
          <button onClick={placeIt} disabled={loading} style={{width:"100%",marginTop:20,padding:"14px",background:loading?"#a78bfa":"#7c3aed",color:"#fff",border:"none",borderRadius:12,fontSize:15,fontWeight:700,cursor:loading?"not-allowed":"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
            {loading?"Processing...": <><CreditCard size={18}/> Place Order — ${finalTotal.toFixed(2)}</>}
          </button>
          <button onClick={()=>setStep(2)} style={{width:"100%",marginTop:8,padding:"10px",background:"none",border:"1px solid #e2e8f0",borderRadius:10,fontSize:13,color:"#64748b",cursor:"pointer"}}>Back</button>
        </div>
      )}
    </div>
  );
}