import{T as a}from"./Tip-Cfd5AjTX.js";import"./jsx-runtime-u17CrQMm.js";import"./i18n-gcXbswCU.js";import"./IconButton-BlRm007J.js";import"./ButtonBase-DpRutrWV.js";import"./iframe-CE24dKuq.js";import"./preload-helper-PPVm8Dsz.js";import"./linkContext-CKChiqLA.js";import"./children-PbX_wwCM.js";import"./classNames-CN4lTu6a.js";import"./FieldHolderParts-lsjlDX1u.js";import"./fieldLayoutContext-sbvHYxYV.js";import"./iconSizeContext-CEAqKKiq.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./icons-C4GFF_io.js";import"./Icon-Biz6ZUIZ.js";import"./Popover-BTfaFA1g.js";import"./index-DxyHib6h.js";import"./index-B1isij-o.js";import"./Button-BinR433a.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-RvR-AcGZ.js";import"./useMergedRef-CNYubuiX.js";import"./Text-DrCnfOFi.js";import"./AnchoredLayer-D6KpP9Cu.js";const S={title:"Tip",component:a,tags:["autodocs"],parameters:{docs:{description:{component:"The legacy title tip. FieldHolder draws one after the label from its `labelTip` (see FieldHolder, WithLabelTip). The panel opens above the button, so the stories leave room over it."}},layout:"centered"},args:{id:"FieldHolder-Form_EditForm_URLSegment-titleTip-tip",fieldLabel:"URL segment",children:"Only lower case letters, numbers and hyphens; spaces become hyphens when you save"}},e={},t={play:async({canvas:o,userEvent:s})=>{await s.click(o.getByRole("button",{name:"Tip for URL segment"}))}},r={args:{children:"The last part of the page address, after the address of the page it sits under. Changing it creates a redirect from the old address, so links to the old address keep working for as long as the redirect exists."},play:async({canvas:o,userEvent:s})=>{await s.click(o.getByRole("button",{name:"Tip for URL segment"}))}},_=["Closed","Open","LongText"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: 'Tip for URL segment'
    }));
  }
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'The last part of the page address, after the address of the page it sits under. Changing it creates a redirect from the old address, so links to the old address keep working for as long as the redirect exists.'
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: 'Tip for URL segment'
    }));
  }
}`,...r.parameters?.docs?.source}}};export{e as Closed,r as LongText,t as Open,_ as __namedExportsOrder,S as default};
