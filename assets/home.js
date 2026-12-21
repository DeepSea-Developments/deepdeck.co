const menu = document.querySelector('#menu');
const nav = document.querySelector('#navigation');
function showNav(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('visible',open);
}
menu.onclick=()=>showNav(!nav.classList.contains('visible'));
document.addEventListener('click',e=>{ if(!menu.contains(e.target)) showNav(false); });
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('visible')){showNav(false);menu.focus();}
});

const choices = document.querySelectorAll('[data-photo]');
const product = document.querySelector('#product');
function select(group,selected){
  for(const item of group) item.setAttribute('aria-pressed',String(item===selected));
}
for(const button of choices){
  button.onclick=()=>{
    select(choices,button);
    product.src='assets/images/photos/DeepDeck'+button.dataset.photo+'.png';
    product.alt='DeepDeck with '+button.ariaLabel.toLowerCase();
  };
}

const examples=[
  [['Run','Run the current file'],['Debug','Start debugging'],['Step','Step over a line'],['Stop','Stop debugging'],
   ['Find','Find in the file'],['Go to','Go to a line'],['Files','Open the file picker'],['Split','Split the editor'],
   ['Indent','Indent the selection'],['Format','Format the file'],['//','Toggle a line comment'],['Shell','Open the terminal'],
   ['Undo','Undo the last change'],['Redo','Redo the last change'],['Save','Save the file'],['Build','Build the project']],
  [['Play','Play or pause the timeline'],['Back','Step back one frame'],['Next','Step forward one frame'],['Mark','Add a marker'],
   ['In','Mark the start'],['Out','Mark the end'],['Split','Split the clip'],['Trim','Trim the clip'],
   ['Mute','Mute audio'],['Solo','Isolate the track'],['Zoom −','Zoom out'],['Zoom +','Zoom in'],
   ['Undo','Undo the last edit'],['Redo','Redo the last edit'],['Save','Save the project'],['Export','Open export settings']],
  [['Bold','Toggle bold text'],['Italic','Toggle italic text'],['Link','Insert a link'],['Quote','Format a quotation'],
   ['H1','Apply heading 1'],['H2','Apply heading 2'],['List','Start a list'],['Note','Add a comment'],
   ['Cut','Cut selected text'],['Copy','Copy selected text'],['Paste','Paste from the clipboard'],['Find','Find text'],
   ['Undo','Undo the last change'],['Redo','Redo the last change'],['Save','Save the document'],['Print','Open the print dialog']]
];
const tabs=document.querySelectorAll('.tabs button');
const grid=document.getElementById('keys');
const keys=examples[0].map(()=>{
  const key=document.createElement('button');
  grid.append(key);
  return key;
});
function setLayer(n){
  select(tabs,tabs[n]);
  document.getElementById('display').textContent=tabs[n].textContent;
  examples[n].forEach(([label,description],index)=>{
    const key=keys[index];
    key.textContent=label;
    key.title=description;
    key.onclick=()=>{
      select(keys,key);
      document.getElementById('action').textContent=label+'  →  '+description;
    };
  });
  keys[0].click();
}
tabs.forEach((tab,i)=>{tab.onclick=()=>setLayer(i);});
setLayer(0);

// Keep every project available when scripts are disabled.
const filters = document.querySelector('.project-filters');
const buttons = filters.querySelectorAll('button');
function showProjects(active) {
  select(buttons, active);
  for (const button of buttons) {
    document.getElementById(button.getAttribute('aria-controls')).hidden = button !== active;
  }
}
for (const button of buttons) button.onclick = () => showProjects(button);
showProjects(buttons[0]);
filters.hidden = false;
