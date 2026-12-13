const form = document.querySelector('form')
const fields = [...form.querySelectorAll('input')]
const message = form.querySelector('output')
const clearMessage = () => { message.textContent = '' }
form.addEventListener('input',clearMessage)
document.querySelector('#sample').addEventListener('click',()=>{
  const example = ['Alex Example','2025550142','Example City']
  fields.forEach((field,i)=>{field.value=example[i]})
  clearMessage()
})
function review(){
  if(!form.reportValidity()) return
  form.reset()
  message.textContent='Preview complete. One seat extender, $99.99 USD with shipping included. No order was placed.'
}
form.addEventListener('submit',event=>{event.preventDefault();review()})
document.querySelector('#review').addEventListener('click',review)
window.addEventListener('pagehide',()=>form.reset())
