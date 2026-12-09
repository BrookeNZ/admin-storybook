import{j as o}from"./jsx-runtime-u17CrQMm.js";import{r as d}from"./iframe-Bp4XEeWu.js";import{B as g}from"./Button-DHgBO9qn.js";import{C as m}from"./ConfirmDialog-Cmf27qhu.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonBase-DJJsj7qL.js";import"./linkContext-CBN41KYV.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-dDnTHWTD.js";import"./classNames-CN4lTu6a.js";import"./Dialog-CPn6-T8s.js";import"./Alert-D6TrOvPT.js";import"./IconButton-VbyQpYoj.js";import"./i18n-gcXbswCU.js";import"./statusLabel-B2EFyunL.js";import"./icons-DOjFVvtC.js";import"./Stack-O704Rvb4.js";import"./fieldLayoutContext-Cmi6fAri.js";const{fn:l}=__STORYBOOK_MODULE_TEST__,B={title:"ConfirmDialog",component:m,tags:["autodocs"],parameters:{docs:{description:{component:"Each story opens it from its button; the canvas opens it for you."}}},args:{open:!1,heading:'Archive "Our team"?',description:"The block is removed from this page and kept in the archive.",confirmLabel:"Archive",tone:"danger",onConfirm:l(),onCancel:l()}},a=({onConfirm:e,onCancel:t,...c})=>{const[u,s]=d.useState(c.open);return o.jsxs(o.Fragment,{children:[o.jsx(g,{onClick:()=>s(!0),children:"Open dialog"}),o.jsx(m,{...c,open:u,onConfirm:()=>{e(),s(!1)},onCancel:()=>{t(),s(!1)}})]})},p=async({canvas:e,userEvent:t})=>{await t.click(e.getByRole("button",{name:"Open dialog"})),await e.findByRole("dialog")},n={render:e=>o.jsx(a,{...e}),play:p},r={args:{heading:"Delete link?",description:"Are you sure you want to delete this link?",confirmLabel:"Delete"},render:e=>o.jsx(a,{...e}),play:p},i={args:{heading:'Unpublish "Our guides to growing clumping and running bamboo in small city gardens"?',description:"You are unpublishing content that is being used in 3 other published section(s). This could cause a published page to have missing components on the live site. Do you want to unpublish anyway?",confirmLabel:"Unpublish"},render:e=>o.jsx(a,{...e}),play:p},U=["Archive","Delete","LongText"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => <ConfirmHost {...args} />,
  play: openDialog
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    heading: 'Delete link?',
    description: 'Are you sure you want to delete this link?',
    confirmLabel: 'Delete'
  },
  render: args => <ConfirmHost {...args} />,
  play: openDialog
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    heading: 'Unpublish "Our guides to growing clumping and running bamboo in small city gardens"?',
    description: 'You are unpublishing content that is being used in 3 other published section(s). This could cause a published page to have missing components on the live site. Do you want to unpublish anyway?',
    confirmLabel: 'Unpublish'
  },
  render: args => <ConfirmHost {...args} />,
  play: openDialog
}`,...i.parameters?.docs?.source}}};export{n as Archive,r as Delete,i as LongText,U as __namedExportsOrder,B as default};
