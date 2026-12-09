import{j as s}from"./jsx-runtime-u17CrQMm.js";import{r as d}from"./iframe-Bp4XEeWu.js";import{S as l}from"./Stack-O704Rvb4.js";import{T as c}from"./Tag-_NvjgZSh.js";import{m as u}from"./icons-DOjFVvtC.js";import"./preload-helper-PPVm8Dsz.js";import"./classNames-CN4lTu6a.js";import"./i18n-gcXbswCU.js";import"./IconButton-VbyQpYoj.js";import"./ButtonBase-DJJsj7qL.js";import"./linkContext-CBN41KYV.js";import"./iconSizeContext-dDnTHWTD.js";const I={title:"Tag",component:c,tags:["autodocs"],parameters:{docs:{description:{component:"The multiple Combobox's chosen options, which it draws with this component. The `flat` variant is a label on the hover ground with no visible border, at the body size."}}},args:{children:"Annual reports"}},e={},r={args:{variant:"flat",children:"Content block"}},o={args:{icon:s.jsx(u,{})}},h=()=>{const[i,m]=d.useState(["Annual reports","Board","Community"]);return s.jsx(l,{direction:"row",spacing:1,children:i.map(n=>s.jsx(c,{onRemove:()=>m(i.filter(p=>p!==n)),children:n},n))})},a={render:()=>s.jsx(h,{})},t={args:{children:"Removed from the live site and waiting for review by the board",onRemove:()=>{}}},L=["Default","Flat","WithIcon","Removable","LongText"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'flat',
    children: 'Content block'
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    icon: <PagesIcon />
  }
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <RemovableList />
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Removed from the live site and waiting for review by the board',
    onRemove: () => undefined
  }
}`,...t.parameters?.docs?.source}}};export{e as Default,r as Flat,t as LongText,a as Removable,o as WithIcon,L as __namedExportsOrder,I as default};
