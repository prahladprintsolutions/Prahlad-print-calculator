const ids = ["width","height","unit","rate","waste","qty"];
const el = id => document.getElementById(id);
function calculate(){
  const w = Math.max(0, Number(el("width").value)||0);
  const h = Math.max(0, Number(el("height").value)||0);
  const rate = Math.max(0, Number(el("rate").value)||0);
  const waste = Math.max(0, Number(el("waste").value)||0);
  const qty = Math.max(1, Math.floor(Number(el("qty").value)||1));
  const factor = el("unit").value === "inch" ? 1/144 : el("unit").value === "m" ? 10.7639104 : 1;
  const oneArea = w*h*factor;
  const totalArea = oneArea*qty*(1+waste/100);
  el("area").textContent = `${oneArea.toFixed(2)} sq ft`;
  el("totalArea").textContent = `${totalArea.toFixed(2)} sq ft`;
  el("cost").textContent = `₹${(totalArea*rate).toFixed(2)}`;
}
ids.forEach(id => el(id).addEventListener("input", calculate));
el("reset").addEventListener("click",()=>{el("width").value=10;el("height").value=5;el("unit").value="ft";el("rate").value=12;el("waste").value=0;el("qty").value=1;calculate();});
calculate();
