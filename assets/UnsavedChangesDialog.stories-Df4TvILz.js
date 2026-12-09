import{j as o}from"./jsx-runtime-u17CrQMm.js";import{r as m}from"./iframe-Bp4XEeWu.js";import{B as c}from"./Button-DHgBO9qn.js";import{U as s}from"./UnsavedChangesDialog-z-z_twk-.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonBase-DJJsj7qL.js";import"./linkContext-CBN41KYV.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-dDnTHWTD.js";import"./classNames-CN4lTu6a.js";import"./Dialog-CPn6-T8s.js";import"./Alert-D6TrOvPT.js";import"./IconButton-VbyQpYoj.js";import"./i18n-gcXbswCU.js";import"./statusLabel-B2EFyunL.js";import"./icons-DOjFVvtC.js";import"./Stack-O704Rvb4.js";import"./fieldLayoutContext-Cmi6fAri.js";const{fn:r}=__STORYBOOK_MODULE_TEST__,w={title:"UnsavedChangesDialog",component:s,tags:["autodocs"],parameters:{docs:{description:{component:"The story opens it from its button; the canvas opens it for you."}}},args:{open:!1,onStay:r(),onLeave:r()}},d=({onStay:e,onLeave:a,...p})=>{const[i,n]=m.useState(p.open);return o.jsxs(o.Fragment,{children:[o.jsx(c,{onClick:()=>n(!0),children:"Leave page"}),o.jsx(s,{open:i,onStay:()=>{e(),n(!1)},onLeave:()=>{a(),n(!1)}})]})},t={render:e=>o.jsx(d,{...e}),play:async({canvas:e,userEvent:a})=>{await a.click(e.getByRole("button",{name:"Leave page"})),await e.findByRole("dialog")}},T=["Open"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source}}};export{t as Open,T as __namedExportsOrder,w as default};
