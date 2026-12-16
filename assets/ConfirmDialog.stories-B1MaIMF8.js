import{j as o}from"./jsx-runtime-u17CrQMm.js";import{r as d}from"./iframe-C8qGOQkb.js";import{B as g}from"./Button-C179wVUc.js";import{C as l}from"./ConfirmDialog-BIHwXSHM.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonBase-DE_0_B8d.js";import"./linkContext-BAn7oA1h.js";import"./children-CyDQFUSg.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-DpSjd_9g.js";import"./classNames-CN4lTu6a.js";import"./Dialog-g0xj2GYm.js";import"./Alert-B7dydkwP.js";import"./NoticeShell-8PlaAZIk.js";import"./IconButton-D5IScnHF.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./icons-97YzuFHW.js";import"./Icon-bMO0nthz.js";import"./focusable-A9QzpVbx.js";import"./Heading-33s2IbqJ.js";import"./Stack-CsRQMg7M.js";import"./fieldLayoutContext-l-rIcLsm.js";import"./tabStripRuleContext-BClExlB5.js";const{fn:c}=__STORYBOOK_MODULE_TEST__,K={title:"ConfirmDialog",component:l,tags:["autodocs"],parameters:{docs:{description:{component:"Each story opens it from its button; the canvas opens it for you."}}},args:{open:!1,heading:'Archive "Our team"?',description:"The block is removed from this page and kept in the archive.",confirmLabel:"Archive",tone:"danger",onConfirm:c(),onCancel:c()}},a=({onConfirm:e,onCancel:t,...m})=>{const[u,s]=d.useState(m.open);return o.jsxs(o.Fragment,{children:[o.jsx(g,{onClick:()=>s(!0),children:"Open dialog"}),o.jsx(l,{...m,open:u,onConfirm:()=>{e(),s(!1)},onCancel:()=>{t(),s(!1)}})]})},p=async({canvas:e,userEvent:t})=>{await t.click(e.getByRole("button",{name:"Open dialog"})),await e.findByRole("dialog")},n={render:e=>o.jsx(a,{...e}),play:p},r={args:{heading:"Delete link?",description:"Are you sure you want to delete this link?",confirmLabel:"Delete"},render:e=>o.jsx(a,{...e}),play:p},i={args:{heading:'Unpublish "Our guides to growing clumping and running bamboo in small city gardens"?',description:"You are unpublishing content that is being used in 3 other published section(s). This could cause a published page to have missing components on the live site. Do you want to unpublish anyway?",confirmLabel:"Unpublish"},render:e=>o.jsx(a,{...e}),play:p},M=["Archive","Delete","LongText"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};export{n as Archive,r as Delete,i as LongText,M as __namedExportsOrder,K as default};
