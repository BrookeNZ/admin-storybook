import{j as o}from"./jsx-runtime-u17CrQMm.js";import{r as m}from"./iframe-C8qGOQkb.js";import{B as c}from"./Button-C179wVUc.js";import{U as s}from"./UnsavedChangesDialog-BmIKwnNQ.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonBase-DE_0_B8d.js";import"./linkContext-BAn7oA1h.js";import"./children-CyDQFUSg.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-DpSjd_9g.js";import"./classNames-CN4lTu6a.js";import"./Dialog-g0xj2GYm.js";import"./Alert-B7dydkwP.js";import"./NoticeShell-8PlaAZIk.js";import"./IconButton-D5IScnHF.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./icons-97YzuFHW.js";import"./Icon-bMO0nthz.js";import"./focusable-A9QzpVbx.js";import"./Heading-33s2IbqJ.js";import"./Stack-CsRQMg7M.js";import"./fieldLayoutContext-l-rIcLsm.js";import"./tabStripRuleContext-BClExlB5.js";const{fn:n}=__STORYBOOK_MODULE_TEST__,F={title:"UnsavedChangesDialog",component:s,tags:["autodocs"],parameters:{docs:{description:{component:"The story opens it from its button; the canvas opens it for you."}}},args:{open:!1,onStay:n(),onLeave:n()}},d=({onStay:e,onLeave:a,...p})=>{const[i,r]=m.useState(p.open);return o.jsxs(o.Fragment,{children:[o.jsx(c,{onClick:()=>r(!0),children:"Leave page"}),o.jsx(s,{open:i,onStay:()=>{e(),r(!1)},onLeave:()=>{a(),r(!1)}})]})},t={render:e=>o.jsx(d,{...e}),play:async({canvas:e,userEvent:a})=>{await a.click(e.getByRole("button",{name:"Leave page"})),await e.findByRole("dialog")}},K=["Open"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
