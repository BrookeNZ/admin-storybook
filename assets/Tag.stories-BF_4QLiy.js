import{j as s}from"./jsx-runtime-u17CrQMm.js";import{r as d}from"./iframe-Bv7oeH7y.js";import{S as l}from"./Stack-CsRQMg7M.js";import{T as c}from"./Tag-Dg57dC5C.js";import{p as u}from"./icons-BiFyY8KX.js";import"./preload-helper-PPVm8Dsz.js";import"./classNames-CN4lTu6a.js";import"./i18n-gcXbswCU.js";import"./IconButton-CHk2k8N2.js";import"./ButtonBase-DbspBz-y.js";import"./linkContext-BFPddLzg.js";import"./children-DQhJ7wpc.js";import"./Icon-6TeTkeb-.js";import"./iconSizeContext-VsZGM_cU.js";const y={title:"Tag",component:c,tags:["autodocs"],parameters:{docs:{description:{component:"The multiple Combobox's chosen options, which it draws with this component. The `flat` variant is a label on the quiet background with no visible border, at 11px."}}},args:{children:"Annual reports"}},e={},r={args:{variant:"flat",children:"Content block"}},o={args:{icon:s.jsx(u,{})}},g=()=>{const[i,m]=d.useState(["Annual reports","Board","Community"]);return s.jsx(l,{direction:"row",spacing:1,children:i.map(n=>s.jsx(c,{onRemove:()=>m(i.filter(p=>p!==n)),children:n},n))})},t={render:()=>s.jsx(g,{})},a={args:{children:"Removed from the live site and waiting for review by the board",onRemove:()=>{}}},E=["Default","Flat","WithIcon","Removable","LongText"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'flat',
    children: 'Content block'
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    icon: <PagesIcon />
  }
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <RemovableList />
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Removed from the live site and waiting for review by the board',
    onRemove: () => undefined
  }
}`,...a.parameters?.docs?.source}}};export{e as Default,r as Flat,a as LongText,t as Removable,o as WithIcon,E as __namedExportsOrder,y as default};
