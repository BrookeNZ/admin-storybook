import{j as e}from"./jsx-runtime-u17CrQMm.js";import{D as m}from"./Disclosure-DXBB3Y6S.js";import{H as n}from"./heldControls-C2PlCRHI.js";import"./iframe-Bv7oeH7y.js";import"./preload-helper-PPVm8Dsz.js";import"./index-IBAMV9e5.js";import"./index-wN9iwnVt.js";import"./fieldLayoutContext-BBKhhnUz.js";import"./Popover-DtVf0UuB.js";import"./Button-CbTCdts7.js";import"./ButtonBase-DbspBz-y.js";import"./linkContext-BFPddLzg.js";import"./children-DQhJ7wpc.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-VsZGM_cU.js";import"./classNames-CN4lTu6a.js";import"./SearchField-vi8BseNf.js";import"./FieldHolderParts-C-CmIEvP.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./icons-BiFyY8KX.js";import"./Icon-6TeTkeb-.js";import"./useMergedRef-BlCVbb33.js";import"./Text-DrCnfOFi.js";import"./AnchoredLayer-6FJVHbS0.js";import"./Checkbox-DSJxByT2.js";import"./FieldHolder-BAIccFL0.js";import"./ErrorText-C1kFiAgr.js";import"./Tip-D0LzvzIX.js";import"./IconButton-CHk2k8N2.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-ibR_00l6.js";const{fn:c}=__STORYBOOK_MODULE_TEST__,J={title:"Disclosure",component:m,tags:["autodocs"],args:{heading:"Metadata",onOpenChange:c(),children:e.jsxs(e.Fragment,{children:[e.jsx(n,{name:"MetaTitle",label:"Meta title"}),e.jsx(n,{name:"MetaDescription",label:"Meta description",description:"Shown under the page title in search results"})]})}},t={},a={args:{defaultOpen:!0}},r={play:async({canvas:i,userEvent:p})=>{await p.click(i.getByRole("button",{name:"Metadata"}))}},o={args:{headingLevel:2,defaultOpen:!0}},s={args:{heading:"Search engine metadata, social sharing images and the extra tags this page adds to its head",defaultOpen:!0}},N=["Closed","Open","Opening","HeadingLevel","LongTitle"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
