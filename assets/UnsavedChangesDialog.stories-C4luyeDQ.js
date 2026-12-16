import{j as o}from"./jsx-runtime-u17CrQMm.js";import{r as m}from"./iframe-DqrstsPW.js";import{B as c}from"./Button-CdgXuAB5.js";import{U as s}from"./UnsavedChangesDialog-CeiLP6Ad.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonBase-BUwrTxLR.js";import"./linkContext-DwcoPIVT.js";import"./children-C88kILqT.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-DGmnkSTz.js";import"./classNames-CN4lTu6a.js";import"./Dialog-BlvTE7mi.js";import"./Alert-CcVeVKbw.js";import"./NoticeShell-Dnx5W24n.js";import"./IconButton-CgSPqa1b.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./icons-Bu-mBxjM.js";import"./Icon-xjKScHUR.js";import"./focusable-A9QzpVbx.js";import"./Heading-33s2IbqJ.js";import"./Stack-CsRQMg7M.js";import"./fieldLayoutContext-a6V7Npf-.js";import"./tabStripRuleContext-DtnmPvmy.js";const{fn:n}=__STORYBOOK_MODULE_TEST__,F={title:"UnsavedChangesDialog",component:s,tags:["autodocs"],parameters:{docs:{description:{component:"The story opens it from its button; the canvas opens it for you."}}},args:{open:!1,onStay:n(),onLeave:n()}},d=({onStay:e,onLeave:a,...p})=>{const[i,r]=m.useState(p.open);return o.jsxs(o.Fragment,{children:[o.jsx(c,{onClick:()=>r(!0),children:"Leave page"}),o.jsx(s,{open:i,onStay:()=>{e(),r(!1)},onLeave:()=>{a(),r(!1)}})]})},t={render:e=>o.jsx(d,{...e}),play:async({canvas:e,userEvent:a})=>{await a.click(e.getByRole("button",{name:"Leave page"})),await e.findByRole("dialog")}},K=["Open"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <UnsavedChangesHost {...args} />,
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: 'Leave page'
    }));
    await canvas.findByRole('dialog');
  }
}`,...t.parameters?.docs?.source}}};export{t as Open,K as __namedExportsOrder,F as default};
