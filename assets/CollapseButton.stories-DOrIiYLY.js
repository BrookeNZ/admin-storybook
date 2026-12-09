import{j as a}from"./jsx-runtime-u17CrQMm.js";import{r as d}from"./iframe-Bp4XEeWu.js";import{C as n}from"./CollapseButton-DBusgxzq.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonBase-DJJsj7qL.js";import"./linkContext-CBN41KYV.js";import"./icons-DOjFVvtC.js";import"./iconSizeContext-dDnTHWTD.js";import"./classNames-CN4lTu6a.js";const f={title:"CollapseButton",component:n,tags:["autodocs"],parameters:{docs:{description:{component:"Drawn in the footers of the section menu and the section sidebar."}}},args:{collapsed:!1,onClick:()=>{},children:"Collapse menu"}},t=e=>{const[s,p]=d.useState(e.collapsed);return a.jsx(n,{...e,collapsed:s,onClick:()=>p(!s),children:s?"Expand menu":"Collapse menu"})},r={render:e=>a.jsx(t,{...e})},o={args:{collapsed:!0,children:"Expand menu"},render:e=>a.jsx(t,{...e})},h=["Expanded","Collapsed"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => <Toggling {...args} />
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    collapsed: true,
    children: 'Expand menu'
  },
  render: args => <Toggling {...args} />
}`,...o.parameters?.docs?.source}}};export{o as Collapsed,r as Expanded,h as __namedExportsOrder,f as default};
