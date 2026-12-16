import{j as a}from"./jsx-runtime-u17CrQMm.js";import{r as d}from"./iframe-CE24dKuq.js";import{C as t}from"./CollapseButton-CYxQaHOU.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonBase-DpRutrWV.js";import"./linkContext-CKChiqLA.js";import"./children-PbX_wwCM.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./icons-C4GFF_io.js";import"./Icon-Biz6ZUIZ.js";import"./iconSizeContext-CEAqKKiq.js";import"./classNames-CN4lTu6a.js";const S={title:"CollapseButton",component:t,tags:["autodocs"],parameters:{docs:{description:{component:"Drawn in the footers of the section menu and the section sidebar."}}},args:{collapsed:!1,onClick:()=>{},children:"Collapse menu"}},n=e=>{const[s,p]=d.useState(e.collapsed);return a.jsx(t,{...e,collapsed:s,onClick:()=>p(!s),children:s?"Expand menu":"Collapse menu"})},r={render:e=>a.jsx(n,{...e})},o={args:{collapsed:!0,children:"Expand menu"},render:e=>a.jsx(n,{...e})},T=["Expanded","Collapsed"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => <Toggling {...args} />
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    collapsed: true,
    children: 'Expand menu'
  },
  render: args => <Toggling {...args} />
}`,...o.parameters?.docs?.source}}};export{o as Collapsed,r as Expanded,T as __namedExportsOrder,S as default};
