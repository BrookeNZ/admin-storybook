import{j as g}from"./jsx-runtime-u17CrQMm.js";import{r as l}from"./iframe-Bp4XEeWu.js";import{P as i}from"./Pagination-DawQ4uuq.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-DHgBO9qn.js";import"./ButtonBase-DJJsj7qL.js";import"./linkContext-CBN41KYV.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-dDnTHWTD.js";import"./classNames-CN4lTu6a.js";import"./fieldLayoutContext-Cmi6fAri.js";import"./i18n-gcXbswCU.js";import"./Stack-O704Rvb4.js";const{fn:f}=__STORYBOOK_MODULE_TEST__,$={title:"Pagination",component:i,tags:["autodocs"],parameters:{docs:{description:{component:"The page count takes the list view's muted text."}}},args:{"aria-label":"Version pages",page:2,pageCount:5,onPageChange:f()}},P=({page:e,onPageChange:c,...m})=>{const[d,u]=l.useState(e);return g.jsx(i,{...m,page:d,onPageChange:p=>{c(p),u(p)}})},t=e=>g.jsx(P,{...e}),a={render:t},r={args:{page:1},render:t},s={args:{page:5},render:t},o={args:{"aria-label":"Pages of this folder",page:2,pageCount:3,onPageChange:void 0,pageHref:e=>`#page-${e}`}},n={args:{"aria-label":"Pages of this folder",page:3,pageCount:3,onPageChange:void 0,pageHref:e=>`#page-${e}`}},v=["Default","FirstPage","LastPage","Links","LinksLastPage"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    page: 1
  },
  render
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    page: 5
  },
  render
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Pages of this folder',
    page: 2,
    pageCount: 3,
    onPageChange: undefined,
    pageHref: (page: number) => \`#page-\${page}\`
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Pages of this folder',
    page: 3,
    pageCount: 3,
    onPageChange: undefined,
    pageHref: (page: number) => \`#page-\${page}\`
  }
}`,...n.parameters?.docs?.source}}};export{a as Default,r as FirstPage,s as LastPage,o as Links,n as LinksLastPage,v as __namedExportsOrder,$ as default};
