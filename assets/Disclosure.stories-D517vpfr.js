import{j as e}from"./jsx-runtime-u17CrQMm.js";import{D as m}from"./Disclosure-BsK2U1mM.js";import{H as n}from"./heldControls-Ctbv8bac.js";import"./iframe-CE24dKuq.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DxyHib6h.js";import"./index-B1isij-o.js";import"./fieldLayoutContext-sbvHYxYV.js";import"./Popover-BTfaFA1g.js";import"./Button-BinR433a.js";import"./ButtonBase-DpRutrWV.js";import"./linkContext-CKChiqLA.js";import"./children-PbX_wwCM.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-CEAqKKiq.js";import"./classNames-CN4lTu6a.js";import"./SearchField-RvR-AcGZ.js";import"./FieldHolderParts-lsjlDX1u.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./icons-C4GFF_io.js";import"./Icon-Biz6ZUIZ.js";import"./useMergedRef-CNYubuiX.js";import"./Text-DrCnfOFi.js";import"./AnchoredLayer-D6KpP9Cu.js";import"./Checkbox-CQ6WlG8K.js";import"./FieldHolder-Uw2ud699.js";import"./ErrorText-D80LWAnd.js";import"./Tip-Cfd5AjTX.js";import"./IconButton-BlRm007J.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-DOYmpj5P.js";const{fn:c}=__STORYBOOK_MODULE_TEST__,J={title:"Disclosure",component:m,tags:["autodocs"],args:{heading:"Metadata",onOpenChange:c(),children:e.jsxs(e.Fragment,{children:[e.jsx(n,{name:"MetaTitle",label:"Meta title"}),e.jsx(n,{name:"MetaDescription",label:"Meta description",description:"Shown under the page title in search results"})]})}},t={},a={args:{defaultOpen:!0}},r={play:async({canvas:i,userEvent:p})=>{await p.click(i.getByRole("button",{name:"Metadata"}))}},o={args:{headingLevel:2,defaultOpen:!0}},s={args:{heading:"Search engine metadata, social sharing images and the extra tags this page adds to its head",defaultOpen:!0}},N=["Closed","Open","Opening","HeadingLevel","LongTitle"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
