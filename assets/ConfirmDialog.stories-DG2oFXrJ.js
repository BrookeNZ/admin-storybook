import{j as o}from"./jsx-runtime-u17CrQMm.js";import{r as d}from"./iframe-BMSGWWAs.js";import{B as g}from"./Button-BzBhpIhy.js";import{C as l}from"./ConfirmDialog-BJ9Kf_US.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonBase-XbwE5GbE.js";import"./linkContext-DH6KS2Y1.js";import"./children-Em_hUl7o.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-CL3YO5Ka.js";import"./classNames-CN4lTu6a.js";import"./Dialog-BH2VsId_.js";import"./Alert-Df0VyPw4.js";import"./NoticeShell-BtL4j40b.js";import"./IconButton-xNvoL6JL.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./icons-VwmzGSJJ.js";import"./Icon-7mP_XtHC.js";import"./focusable-A9QzpVbx.js";import"./Heading-33s2IbqJ.js";import"./Stack-CsRQMg7M.js";import"./fieldLayoutContext-HKAJgvuD.js";import"./tabStripRuleContext-Cqo3fw69.js";const{fn:c}=__STORYBOOK_MODULE_TEST__,K={title:"ConfirmDialog",component:l,tags:["autodocs"],parameters:{docs:{description:{component:"Each story opens it from its button; the canvas opens it for you."}}},args:{open:!1,heading:'Archive "Our team"?',description:"The block is removed from this page and kept in the archive.",confirmLabel:"Archive",tone:"danger",onConfirm:c(),onCancel:c()}},a=({onConfirm:e,onCancel:t,...m})=>{const[u,s]=d.useState(m.open);return o.jsxs(o.Fragment,{children:[o.jsx(g,{onClick:()=>s(!0),children:"Open dialog"}),o.jsx(l,{...m,open:u,onConfirm:()=>{e(),s(!1)},onCancel:()=>{t(),s(!1)}})]})},p=async({canvas:e,userEvent:t})=>{await t.click(e.getByRole("button",{name:"Open dialog"})),await e.findByRole("dialog")},n={render:e=>o.jsx(a,{...e}),play:p},r={args:{heading:"Delete link?",description:"Are you sure you want to delete this link?",confirmLabel:"Delete"},render:e=>o.jsx(a,{...e}),play:p},i={args:{heading:'Unpublish "Our guides to growing clumping and running bamboo in small city gardens"?',description:"You are unpublishing content that is being used in 3 other published section(s). This could cause a published page to have missing components on the live site. Do you want to unpublish anyway?",confirmLabel:"Unpublish"},render:e=>o.jsx(a,{...e}),play:p},M=["Archive","Delete","LongText"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
