import{j as e}from"./jsx-runtime-u17CrQMm.js";import{D as m}from"./Disclosure-D0lEnyrY.js";import{H as n}from"./heldControls-DdmDAXaz.js";import"./iframe-DqrstsPW.js";import"./preload-helper-PPVm8Dsz.js";import"./fieldLayoutContext-a6V7Npf-.js";import"./Popover-DolNIVHu.js";import"./Button-CdgXuAB5.js";import"./ButtonBase-BUwrTxLR.js";import"./linkContext-DwcoPIVT.js";import"./children-C88kILqT.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-DGmnkSTz.js";import"./classNames-CN4lTu6a.js";import"./SearchField-7MyBOxfD.js";import"./FieldHolderParts-BcMHbRsv.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./icons-Bu-mBxjM.js";import"./Icon-xjKScHUR.js";import"./useMergedRef-Sq_-37Z2.js";import"./Text-DrCnfOFi.js";import"./AnchoredLayer-Cz_LIXkX.js";import"./index-_vCBwYQt.js";import"./index-CjNuCj6y.js";import"./Checkbox-CAlaWl19.js";import"./FieldHolder-BLXIj-E4.js";import"./ErrorText-DNvNbdv_.js";import"./Tip-BXVMoWm1.js";import"./IconButton-CgSPqa1b.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-qQUueTPz.js";const{fn:c}=__STORYBOOK_MODULE_TEST__,J={title:"Disclosure",component:m,tags:["autodocs"],args:{heading:"Metadata",onOpenChange:c(),children:e.jsxs(e.Fragment,{children:[e.jsx(n,{name:"MetaTitle",label:"Meta title"}),e.jsx(n,{name:"MetaDescription",label:"Meta description",description:"Shown under the page title in search results"})]})}},t={},a={args:{defaultOpen:!0}},r={play:async({canvas:i,userEvent:p})=>{await p.click(i.getByRole("button",{name:"Metadata"}))}},o={args:{headingLevel:2,defaultOpen:!0}},s={args:{heading:"Search engine metadata, social sharing images and the extra tags this page adds to its head",defaultOpen:!0}},N=["Closed","Open","Opening","HeadingLevel","LongTitle"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: 'Metadata'
    }));
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    headingLevel: 2,
    defaultOpen: true
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    heading: 'Search engine metadata, social sharing images and the extra tags this page adds to its head',
    defaultOpen: true
  }
}`,...s.parameters?.docs?.source}}};export{t as Closed,o as HeadingLevel,s as LongTitle,a as Open,r as Opening,N as __namedExportsOrder,J as default};
