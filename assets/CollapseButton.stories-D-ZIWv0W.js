import{j as a}from"./jsx-runtime-u17CrQMm.js";import{r as d}from"./iframe-BMSGWWAs.js";import{C as t}from"./CollapseButton-BRSjxhtY.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonBase-XbwE5GbE.js";import"./linkContext-DH6KS2Y1.js";import"./children-Em_hUl7o.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./icons-VwmzGSJJ.js";import"./Icon-7mP_XtHC.js";import"./iconSizeContext-CL3YO5Ka.js";import"./classNames-CN4lTu6a.js";const S={title:"CollapseButton",component:t,tags:["autodocs"],parameters:{docs:{description:{component:"Drawn in the footers of the section menu and the section sidebar."}}},args:{collapsed:!1,onClick:()=>{},children:"Collapse menu"}},n=e=>{const[s,p]=d.useState(e.collapsed);return a.jsx(t,{...e,collapsed:s,onClick:()=>p(!s),children:s?"Expand menu":"Collapse menu"})},r={render:e=>a.jsx(n,{...e})},o={args:{collapsed:!0,children:"Expand menu"},render:e=>a.jsx(n,{...e})},T=["Expanded","Collapsed"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => <Toggling {...args} />
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    collapsed: true,
    children: 'Expand menu'
  },
  render: args => <Toggling {...args} />
}`,...o.parameters?.docs?.source}}};export{o as Collapsed,r as Expanded,T as __namedExportsOrder,S as default};
