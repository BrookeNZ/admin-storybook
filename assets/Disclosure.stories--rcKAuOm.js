import{j as e}from"./jsx-runtime-u17CrQMm.js";import{D as m}from"./Disclosure-BrFN3hY5.js";import{H as n}from"./heldControls-CvZX2-YF.js";import"./iframe-C8qGOQkb.js";import"./preload-helper-PPVm8Dsz.js";import"./fieldLayoutContext-l-rIcLsm.js";import"./Popover-ChjoXklM.js";import"./Button-C179wVUc.js";import"./ButtonBase-DE_0_B8d.js";import"./linkContext-BAn7oA1h.js";import"./children-CyDQFUSg.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-DpSjd_9g.js";import"./classNames-CN4lTu6a.js";import"./SearchField-CzAeXezt.js";import"./FieldHolderParts-CfmF0tuF.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./icons-97YzuFHW.js";import"./Icon-bMO0nthz.js";import"./useMergedRef-BLjy9K40.js";import"./Text-DrCnfOFi.js";import"./AnchoredLayer-DCx9sor7.js";import"./index-o_Btrrn7.js";import"./index-Cq2LYKIo.js";import"./Checkbox-HhqsQSN5.js";import"./FieldHolder-DhywJHfc.js";import"./ErrorText-Bh-bebGL.js";import"./Tip-8b4sS8DV.js";import"./IconButton-D5IScnHF.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-3rq6K-Sz.js";const{fn:c}=__STORYBOOK_MODULE_TEST__,J={title:"Disclosure",component:m,tags:["autodocs"],args:{heading:"Metadata",onOpenChange:c(),children:e.jsxs(e.Fragment,{children:[e.jsx(n,{name:"MetaTitle",label:"Meta title"}),e.jsx(n,{name:"MetaDescription",label:"Meta description",description:"Shown under the page title in search results"})]})}},t={},a={args:{defaultOpen:!0}},r={play:async({canvas:i,userEvent:p})=>{await p.click(i.getByRole("button",{name:"Metadata"}))}},o={args:{headingLevel:2,defaultOpen:!0}},s={args:{heading:"Search engine metadata, social sharing images and the extra tags this page adds to its head",defaultOpen:!0}},N=["Closed","Open","Opening","HeadingLevel","LongTitle"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
