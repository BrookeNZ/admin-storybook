import{j as e}from"./jsx-runtime-u17CrQMm.js";import{D as m}from"./Disclosure-BFuLFWSC.js";import{H as n}from"./heldControls-VWRGdwH4.js";import"./iframe-BMSGWWAs.js";import"./preload-helper-PPVm8Dsz.js";import"./fieldLayoutContext-HKAJgvuD.js";import"./Popover-DgB9ut_9.js";import"./Button-BzBhpIhy.js";import"./ButtonBase-XbwE5GbE.js";import"./linkContext-DH6KS2Y1.js";import"./children-Em_hUl7o.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-CL3YO5Ka.js";import"./classNames-CN4lTu6a.js";import"./SearchField-BCxRv_AE.js";import"./FieldHolderParts-NJwfit9o.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./icons-VwmzGSJJ.js";import"./Icon-7mP_XtHC.js";import"./useMergedRef-DqgUDf9q.js";import"./Text-DrCnfOFi.js";import"./AnchoredLayer-C5hzaDO8.js";import"./index-4PFykRhX.js";import"./index-BiNFVYSA.js";import"./Checkbox-Ds9fkTmb.js";import"./FieldHolder-BPWh7xzu.js";import"./ErrorText-Cx78Md8a.js";import"./Tip-NblT_GNs.js";import"./IconButton-xNvoL6JL.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-Bgmk6MpU.js";const{fn:c}=__STORYBOOK_MODULE_TEST__,J={title:"Disclosure",component:m,tags:["autodocs"],args:{heading:"Metadata",onOpenChange:c(),children:e.jsxs(e.Fragment,{children:[e.jsx(n,{name:"MetaTitle",label:"Meta title"}),e.jsx(n,{name:"MetaDescription",label:"Meta description",description:"Shown under the page title in search results"})]})}},t={},a={args:{defaultOpen:!0}},r={play:async({canvas:i,userEvent:p})=>{await p.click(i.getByRole("button",{name:"Metadata"}))}},o={args:{headingLevel:2,defaultOpen:!0}},s={args:{heading:"Search engine metadata, social sharing images and the extra tags this page adds to its head",defaultOpen:!0}},N=["Closed","Open","Opening","HeadingLevel","LongTitle"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
