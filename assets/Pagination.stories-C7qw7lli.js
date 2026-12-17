import{j as g}from"./jsx-runtime-u17CrQMm.js";import{r as l}from"./iframe-BMSGWWAs.js";import{P as i}from"./Pagination-UK43q9RA.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-BzBhpIhy.js";import"./ButtonBase-XbwE5GbE.js";import"./linkContext-DH6KS2Y1.js";import"./children-Em_hUl7o.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-CL3YO5Ka.js";import"./classNames-CN4lTu6a.js";import"./fieldLayoutContext-HKAJgvuD.js";import"./i18n-gcXbswCU.js";import"./Stack-CsRQMg7M.js";import"./Text-DrCnfOFi.js";const{fn:f}=__STORYBOOK_MODULE_TEST__,D={title:"Pagination",component:i,tags:["autodocs"],parameters:{docs:{description:{component:"The page count takes the list view's muted text."}}},args:{"aria-label":"Version pages",page:2,pageCount:5,onPageChange:f()}},P=({page:e,onPageChange:c,...m})=>{const[d,u]=l.useState(e);return g.jsx(i,{...m,page:d,onPageChange:p=>{c(p),u(p)}})},n=e=>g.jsx(P,{...e}),a={render:n},r={args:{page:1},render:n},s={args:{page:5},render:n},o={args:{"aria-label":"Pages of this folder",page:2,pageCount:3,onPageChange:void 0,pageHref:e=>`#page-${e}`}},t={args:{"aria-label":"Pages of this folder",page:3,pageCount:3,onPageChange:void 0,pageHref:e=>`#page-${e}`}},F=["Default","FirstPage","LastPage","Links","LinksLastPage"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Pages of this folder',
    page: 3,
    pageCount: 3,
    onPageChange: undefined,
    pageHref: (page: number) => \`#page-\${page}\`
  }
}`,...t.parameters?.docs?.source}}};export{a as Default,r as FirstPage,s as LastPage,o as Links,t as LinksLastPage,F as __namedExportsOrder,D as default};
